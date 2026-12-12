import fs from "fs";
import path from "path";
import asyncHandler from "../utils/asyncHandler.js";
import Document from "../models/Document.js";
import { extractTextFromFile, getFileType } from "../services/parserService.js";
import { analyzeDocument } from "../services/geminiService.js";
import { generateReportPdf } from "../services/reportService.js";

// @route POST /api/documents/upload
export const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }

  const fileType = getFileType(req.file.mimetype, req.file.originalname);
  if (!fileType) {
    fs.unlinkSync(req.file.path);
    res.status(400);
    throw new Error("Unsupported file type");
  }

  let extractedText;
  try {
    extractedText = await extractTextFromFile(req.file.path, fileType);
  } catch (err) {
    console.error(`Text extraction failed for ${req.file.originalname}:`, err.message);
    res.status(422);
    throw new Error("Could not extract text from file. It may be corrupted or scanned as an image.");
  } finally {
    if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
  }

  if (!extractedText || extractedText.trim().length < 20) {
    res.status(422);
    throw new Error("The document appears to be empty or unreadable");
  }

  const document = await Document.create({
    title: req.body.title || req.file.originalname.replace(/\.[^/.]+$/, ""),
    userId: req.user._id,
    fileName: req.file.originalname,
    fileType,
    originalText: extractedText,
    status: "processing",
  });

  void processAnalysis(document._id, extractedText);

  res.status(201).json({ success: true, document });
});

// @route POST /api/documents/paste
export const pasteText = asyncHandler(async (req, res) => {
  const { title, text } = req.body;

  if (!text || text.trim().length < 20) {
    res.status(400);
    throw new Error("Please paste at least a few sentences of text");
  }

  const document = await Document.create({
    title: title || "Pasted Document",
    userId: req.user._id,
    fileName: "pasted-text.txt",
    fileType: "pasted",
    originalText: text,
    status: "processing",
  });

  void processAnalysis(document._id, text);

  res.status(201).json({ success: true, document });
});

const friendlyAiError = (error) => {
  console.error("Gemini analysis error:", error);
  console.error("Gemini error message:", error?.message);
  console.error("Gemini error status:", error?.status || error?.code);

  const msg = String(error?.message || "");

  if (/GEMINI_API_KEY is not configured/i.test(msg))
    return "The server has no Gemini API key configured.";

  if (/API key|API_KEY_INVALID|permission|403|401/i.test(msg))
    return "The Gemini API key was rejected. Check GEMINI_API_KEY on the server.";

  if (/429|quota|RESOURCE_EXHAUSTED/i.test(msg))
    return "The Gemini API quota was exceeded. Please try again later.";

  if (/503|UNAVAILABLE|high demand/i.test(msg))
    return "The AI service is temporarily busy. We retried automatically; please try again in a minute.";

  if (/504|DEADLINE_EXCEEDED|deadline expired/i.test(msg))
    return "The AI service took too long to respond. Please try again shortly.";

  if (/404|not found/i.test(msg))
    return "The configured AI model is unavailable. Please try again in a moment.";

  if (/JSON/i.test(msg))
    return "The AI returned an unreadable response. Please try again.";

  return "The AI analysis could not be completed. Please try again shortly.";
};

const processAnalysis = async (documentId, text) => {
  try {
    const analysis = await analyzeDocument(text);
    await Document.findByIdAndUpdate(documentId, {
      ...analysis,
      status: "completed",
      errorMessage: "",
    });
  } catch (error) {
    console.error("AI analysis failed:", error.message);
    try {
      await Document.findByIdAndUpdate(documentId, {
        status: "failed",
        errorMessage: friendlyAiError(error),
      });
    } catch (updateError) {
      // This job runs after the upload response has been sent. Do not let a
      // secondary database failure become an unhandled rejection.
      console.error("Could not mark analysis as failed:", updateError.message);
    }
  }
};

// @route GET /api/documents
export const getDocuments = asyncHandler(async (req, res) => {
  const search = String(req.query.search || "").trim().slice(0, 100);
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 12));

  const query = { userId: req.user._id };
  if (search) {
    // Search literal text, not a user-controlled regular-expression pattern.
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.$or = [
      { title: { $regex: escapedSearch, $options: "i" } },
      { fileName: { $regex: escapedSearch, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;

  const [documents, total] = await Promise.all([
    Document.find(query)
      .select("-originalText -chatHistory")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Document.countDocuments(query),
  ]);

  res.json({
    success: true,
    documents,
    pagination: {
      total,
      page,
      pages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

// @route GET /api/documents/:id
export const getDocumentById = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  res.json({ success: true, document });
});

// @route GET /api/documents/:id/status
export const getDocumentStatus = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, userId: req.user._id }).select("status");

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  res.json({ success: true, status: document.status });
});

// @route DELETE /api/documents/:id
export const deleteDocument = asyncHandler(async (req, res) => {
  const document = await Document.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  res.json({ success: true, message: "Document deleted successfully" });
});

// @route GET /api/documents/:id/report
export const downloadReport = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  if (document.status !== "completed") {
    res.status(400);
    throw new Error("Analysis is not yet complete for this document");
  }

  const pdfBuffer = await generateReportPdf(document);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${document.title.replace(/[^a-z0-9]/gi, "_")}_report.pdf"`
  );
  res.send(pdfBuffer);
});

// @route GET /api/documents/stats/overview
export const getStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [total, byRisk, recentCount] = await Promise.all([
    Document.countDocuments({ userId }),
    Document.aggregate([
      { $match: { userId, status: "completed" } },
      { $group: { _id: "$riskLevel", count: { $sum: 1 } } },
    ]),
    Document.countDocuments({
      userId,
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    }),
  ]);

  const riskBreakdown = { Low: 0, Medium: 0, High: 0, Critical: 0 };
  byRisk.forEach((r) => {
    if (r._id) riskBreakdown[r._id] = r.count;
  });

  res.json({
    success: true,
    stats: { total, riskBreakdown, recentCount },
  });
});
