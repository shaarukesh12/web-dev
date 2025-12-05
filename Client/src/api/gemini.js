import { apiPost } from "./client";

export function generateWithGemini(prompt) {
  return apiPost("/api/gemini/generate", { prompt });
}
