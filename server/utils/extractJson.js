// Gemini sometimes wraps JSON in markdown fences or adds stray text.
// This utility safely extracts and parses the first valid JSON object found.
export const extractJson = (rawText) => {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty AI response");
  }

  let cleaned = rawText.trim();
  cleaned = cleaned.replace(/```json/gi, "").replace(/```/g, "").trim();

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("No JSON object found in AI response");
  }

  const jsonString = cleaned.substring(firstBrace, lastBrace + 1);
  return JSON.parse(jsonString);
};

export default extractJson;
