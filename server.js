import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { fal } from "@fal-ai/client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, configured: Boolean(process.env.FAL_KEY) });
});

app.post("/api/generate", async (req, res) => {
  try {
    if (!process.env.FAL_KEY) {
      return res.status(503).json({
        error: "The video provider is not connected yet. Add your FAL_KEY to the .env file and restart the app."
      });
    }

    const { prompt, style = "cinematic horror", audio = true } = req.body || {};
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Enter a video idea first." });
    }
    if (prompt.length > 1800) {
      return res.status(400).json({ error: "Keep your prompt under 1,800 characters." });
    }

    fal.config({ credentials: process.env.FAL_KEY });

    const enhancedPrompt = [
      "Create one original, coherent, cinematic vertical short video for a social media story.",
      "Aspect ratio: vertical portrait 9:16. Compose all important subjects in the center-safe area.",
      `Visual direction: ${String(style).slice(0, 100)}.`,
      "Use deliberate camera movement, clear subject continuity, detailed environments, natural motion, and professional cinematic lighting.",
      audio ? "Include fitting atmospheric sound design and, if appropriate, a calm deep-voiced narrator. Do not add subtitles or text overlays." : "No dialogue, narration, music, or sound effects; silent video.",
      "User's idea: " + prompt.trim(),
      "Avoid: random scene changes, watermarks, logos, unreadable text, flicker, warped faces, excessive motion blur."
    ].join("\n\n");

    const result = await fal.subscribe("fal-ai/ovi", {
      input: {
        prompt: enhancedPrompt,
        resolution: "512x992",
        negative_prompt: "jitter, bad hands, blur, distortion, flicker, watermark, logo, subtitles, text overlay",
        audio_negative_prompt: "robotic, muffled, echo, distorted",
        enable_safety_checker: true
      },
      logs: false
    });

    const videoUrl = result?.data?.video?.url;
    if (!videoUrl) {
      return res.status(502).json({ error: "The video provider finished without returning a video URL. Try again." });
    }

    res.json({
      ok: true,
      videoUrl,
      requestId: result.requestId || null,
      note: "The provider determines the clip duration. This app does not promise a fixed 60-second result."
    });
  } catch (error) {
    console.error("Generation error:", error);
    const message = error?.message || "Video generation failed.";
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CART3R AI Video Studio running at http://localhost:${PORT}`);
});