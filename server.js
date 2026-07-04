import express from "express";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes.js";
import { getClinicData } from "./services/clinicService.js";
import { buildClinicPrompt } from "./services/promptService.js";
import { getGeminiReply } from "./services/geminiService.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

const PORT = 5001;

app.get("/api/clinic", (req, res) => {
  try {
    const clinicData = getClinicData();

    res.json(clinicData);
  } catch (error) {
    console.error("Could not read clinic data:", error);

    res.status(500).json({
      error: "Could not load clinic information."
    });
  }
});

app.get("/api/test-prompt", (req, res) => {
    const clinicData = getClinicData();
  
    const testQuestion = "What time is the hospital open?";
  
    const prompt = buildClinicPrompt(
      clinicData,
      testQuestion
    );
  
    res.type("text").send(prompt);
  });

  app.get("/api/test-gemini", async (req, res) => {
    try {
      const clinicData = getClinicData();
  
      const prompt = buildClinicPrompt(
        clinicData,
        "What time is the hospital open?"
      );
  
      const reply = await getGeminiReply(prompt);
  
      res.json({
        reply: reply
      });
    }catch (error) {
        console.error("Gemini test error message:", error.message);
      
        if (error.status === 429) {
          return res.status(429).json({
            error: "The AI service is temporarily unavailable because this API project has no remaining Gemini quota."
          });
        }
      
        res.status(500).json({
          error: "Gemini could not generate a response."
        });
      }
  });

app.use("/api/chat", chatRoutes);

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});