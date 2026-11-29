
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    app: "QuickShot AI"
  });
});

app.post("/api/storyboard", (req, res) => {
  const { prompt, length = 60, style = "AI Horror" } = req.body || {};

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      error: "Please enter a video idea."
    });
  }

  const scenes = [
    "Opening hook: introduce the mystery.",
    "Set the scene and introduce the main character.",
    "Reveal the first strange event.",
    "Build suspense with an unexpected discovery.",
    "Reveal a major twist.",
    "End with a memorable final moment."
  ];

  res.json({
    app: "QuickShot AI",
    title: prompt.trim(),
    style,
    length,
    scenes,
    narration: `What if this really happened? ${prompt.trim()}`,
    captions: [
      "You won't believe what happened...",
      "Something wasn't right.",
      "But the biggest surprise was still coming."
    ],
    hashtags: [
      "#horror",
      "#aistory",
      "#scary",
      "#storytime",
      "#quickshotai"
    ],
    note: "Storyboard generated. Video rendering is not connected yet."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`QuickShot AI running on port ${PORT}`);
});
