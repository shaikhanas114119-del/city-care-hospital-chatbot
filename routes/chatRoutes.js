import express from "express";
import { getClinicData } from "../services/clinicService.js";
import { buildClinicPrompt } from "../services/promptService.js";
import { getGeminiReply } from "../services/geminiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please send a valid message."
      });
    }

    const clinicData = getClinicData();

    const prompt = buildClinicPrompt(clinicData, message);

    const reply = await getGeminiReply(prompt);

    res.json({
      reply
    });
  } catch (error) {
    console.error("Chat error:", error.message);

    if (error.status === 429) {
      return res.status(429).json({
        error: "The AI service is temporarily unavailable. Please try again shortly."
      });
    }

    if (error.status === 503) {
      return res.status(503).json({
        error: "The AI service is busy right now. Please try again shortly."
      });
    }

    res.status(500).json({
      error: "The chatbot could not generate a response."
    });
  }
});

export default router;