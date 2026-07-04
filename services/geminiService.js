import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

export async function getGeminiReply(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from .env");
  }

  const ai = new GoogleGenAI({
    apiKey
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: prompt
  });

  return response.text;
}