import express from "express";
import {
  uploadDocument,
  pasteText,
  getDocuments,
  getDocumentById,
  getDocumentStatus,
  deleteDocument,
  downloadReport,
  getStats,
} from "../controllers/documentController.js";
import { sendChatMessage, getChatHistory } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/upload", upload.single("file"), uploadDocument);
router.post("/paste", pasteText);
router.get("/stats/overview", getStats);
router.get("/", getDocuments);
router.get("/:id", getDocumentById);
router.get("/:id/status", getDocumentStatus);
router.get("/:id/report", downloadReport);
router.delete("/:id", deleteDocument);

router.post("/:id/chat", sendChatMessage);
router.get("/:id/chat", getChatHistory);

export default router;
