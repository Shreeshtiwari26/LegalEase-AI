import asyncHandler from "../utils/asyncHandler.js";
import Document from "../models/Document.js";
import { chatAboutDocument } from "../services/geminiService.js";

const friendlyChatError = (error) => {
  const message = String(error?.message || "");
  if (/503|UNAVAILABLE|high demand/i.test(message)) {
    return "The AI service is temporarily busy. Please try your question again in a moment.";
  }
  if (/429|RESOURCE_EXHAUSTED|quota/i.test(message)) {
    return "The AI service is temporarily at capacity. Please try again shortly.";
  }
  if (/timeout|aborted/i.test(message)) {
    return "The AI response took too long. Please try a shorter question.";
  }
  return "I could not answer that question right now. Please try again.";
};

// @route POST /api/documents/:id/chat
export const sendChatMessage = asyncHandler(async (req, res) => {
  const message = typeof req.body.message === "string" ? req.body.message.trim() : "";

  if (!message) {
    res.status(400);
    throw new Error("Message cannot be empty");
  }
  if (message.length > 4000) {
    res.status(400);
    throw new Error("Message is too long. Please keep it under 4,000 characters.");
  }

  const document = await Document.findOne({ _id: req.params.id, userId: req.user._id });

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  let aiReply;
  try {
    aiReply = await chatAboutDocument(document.originalText, document.chatHistory, message);
  } catch (error) {
    console.error("Document chat failed:", error.message);
    res.status(503);
    throw new Error(friendlyChatError(error));
  }

  document.chatHistory.push({ role: "user", content: message });
  document.chatHistory.push({ role: "assistant", content: aiReply });
  await document.save();

  res.json({ success: true, reply: aiReply, chatHistory: document.chatHistory });
});

// @route GET /api/documents/:id/chat
export const getChatHistory = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, userId: req.user._id }).select("chatHistory");

  if (!document) {
    res.status(404);
    throw new Error("Document not found");
  }

  res.json({ success: true, chatHistory: document.chatHistory });
});
