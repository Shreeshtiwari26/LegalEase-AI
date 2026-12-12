import mongoose from "mongoose";

const clauseSchema = new mongoose.Schema(
  {
    title: String,
    text: String,
    explanation: String,
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low",
    },
  },
  { _id: false }
);

const dateItemSchema = new mongoose.Schema(
  {
    label: String,
    date: String,
    description: String,
  },
  { _id: false }
);

const moneyItemSchema = new mongoose.Schema(
  {
    label: String,
    amount: String,
    description: String,
  },
  { _id: false }
);

const chatMessageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fileName: { type: String, required: true },
    fileType: {
      type: String,
      enum: ["pdf", "docx", "txt", "pasted"],
      required: true,
    },
    originalText: { type: String, required: true },

    summary: { type: String, default: "" },
    riskScore: { type: Number, default: 0, min: 0, max: 100 },
    riskLevel: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Low",
    },

    dangerousClauses: { type: [clauseSchema], default: [] },
    importantClauses: { type: [clauseSchema], default: [] },
    importantDates: { type: [dateItemSchema], default: [] },
    moneyDetails: { type: [moneyItemSchema], default: [] },
    responsibilities: { type: [String], default: [] },
    negotiationTips: { type: [String], default: [] },
    overallAdvice: { type: String, default: "" },

    status: {
      type: String,
      enum: ["processing", "completed", "failed"],
      default: "processing",
    },

    errorMessage: { type: String, default: "" },

    chatHistory: { type: [chatMessageSchema], default: [] },
  },
  { timestamps: true }
);

documentSchema.index({ title: "text", originalText: "text" });

export default mongoose.model("Document", documentSchema);
