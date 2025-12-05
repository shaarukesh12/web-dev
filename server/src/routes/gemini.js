import { Router } from "express";
import { askGemini } from "../lib/gemini.js";
import { requireAuth } from "../middleware/auth.js";

export const router = Router();

router.post("/generate", requireAuth, async (req, res) => {
  try {
    const { prompt } = req.body;
    const result = await askGemini(prompt);
    res.json({ result });
  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
