import "dotenv/config";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import Document from "./models/Document.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === "production";

const required = ["MONGO_URI", "JWT_SECRET"];
const missing = required.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(", ")}. Copy server/.env.example to server/.env and fill it in.`);
  process.exit(1);
}
if (!process.env.GEMINI_API_KEY) {
  console.warn("WARNING: GEMINI_API_KEY is not set. Uploads will work but AI analysis and chat will fail.");
}

const app = express();
app.set("trust proxy", 1); // correct client IPs behind Render/Vercel proxies

app.use(helmet({ crossOriginResourcePolicy: false, contentSecurityPolicy: false }));

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);
app.use(
  "/api",
  cors((req, cb) => {
    const origin = req.header("Origin");
    const sameOrigin = origin && origin === `${req.protocol}://${req.get("host")}`;
    // No Origin header = curl / server-to-server. Unknown origins simply get no CORS headers,
    // so the browser blocks them (no server error).
    const allow = !origin || sameOrigin || allowedOrigins.includes(origin);
    cb(null, { origin: allow, credentials: true });
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

if (!isProd) app.use(morgan("dev"));

// The Analysis page polls every 3s while a document is processing, so keep the general limit generous.
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1500,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, please try again later." },
  })
);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many auth attempts, please try again later." },
});
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "LegalEase AI API is running", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

// If the React app has been built (npm run build), serve it from this same server (single deployable).
const clientDist = path.resolve(__dirname, "../client/dist");
if (fs.existsSync(path.join(clientDist, "index.html"))) {
  app.use(express.static(clientDist));
  app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  // Analyses run in-process; if the server restarted mid-analysis those docs would spin forever.
  const stale = await Document.updateMany(
    { status: "processing" },
    { status: "failed", errorMessage: "Analysis was interrupted by a server restart. Please upload again." }
  );
  if (stale.modifiedCount) console.log(`Marked ${stale.modifiedCount} interrupted analyses as failed`);

  app.listen(PORT, () => {
    console.log(`LegalEase AI server running on port ${PORT} [${process.env.NODE_ENV || "development"}]`);
  });
};

start();
