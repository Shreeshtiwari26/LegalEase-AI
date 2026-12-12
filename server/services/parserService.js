import fs from "fs";
import path from "path";
import pdfParse from "pdf-parse/lib/pdf-parse.js";
import mammoth from "mammoth";

export const extractTextFromFile = async (filePath, fileType) => {
  if (fileType === "pdf") {
    // pdf-parse bundles pdf.js 1.10, which fails on Node Buffer instances under current Node
    // versions ("bad XRef entry"). A plain Uint8Array copy of the same bytes parses reliably.
    const bytes = new Uint8Array(fs.readFileSync(filePath));
    const data = await pdfParse(bytes);
    return data.text;
  }
  if (fileType === "docx") {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  }
  if (fileType === "txt") {
    return fs.readFileSync(filePath, "utf-8");
  }
  throw new Error("Unsupported file type for parsing");
};

export const getFileType = (mimetype, originalName = "") => {
  if (mimetype === "application/pdf") return "pdf";
  if (mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") return "docx";
  if (mimetype === "text/plain") return "txt";
  const ext = path.extname(originalName).toLowerCase();
  if (ext === ".pdf") return "pdf";
  if (ext === ".docx") return "docx";
  if (ext === ".txt") return "txt";
  return null;
};
