const express = require("express");
const Kuroshiro = require("kuroshiro").default;
const KuromojiAnalyzer = require("kuroshiro-analyzer-kuromoji");

const app = express();
app.use(express.json());

let kuroshiro;

async function init() {
  kuroshiro = new Kuroshiro();
  await kuroshiro.init(new KuromojiAnalyzer());
  console.log("Kuroshiro initialized");
}

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", service: "furigana-api" });
});

// Main endpoint
app.post("/furigana", async (req, res) => {
  try {
    const { text, to = "hiragana", mode = "furigana" } = req.body;

    if (!text) {
      return res.status(400).json({ error: "text is required" });
    }

    if (!["hiragana", "katakana", "romaji"].includes(to)) {
      return res.status(400).json({ error: "to must be hiragana, katakana, or romaji" });
    }

    if (!["normal", "spaced", "okurigana", "furigana"].includes(mode)) {
      return res.status(400).json({ error: "mode must be normal, spaced, okurigana, or furigana" });
    }

    const result = await kuroshiro.convert(text, { to, mode });
    res.json({ result, original: text, to, mode });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET version for simple usage
app.get("/furigana", async (req, res) => {
  try {
    const { text, to = "hiragana", mode = "furigana" } = req.query;

    if (!text) {
      return res.status(400).json({ error: "text query parameter is required" });
    }

    const result = await kuroshiro.convert(text, { to, mode });
    res.json({ result, original: text, to, mode });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

init().then(() => {
  app.listen(PORT, () => {
    console.log(`Furigana API running on port ${PORT}`);
  });
});
