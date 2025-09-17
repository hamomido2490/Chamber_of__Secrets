import express from "express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// تهيئة OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// API endpoint
app.get("/api/prediction", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const response = await client.responses.create({
      model: "gpt-4.1-mini", // سريع ورخيص
      input: `أعطني تنبؤًا قصيرًا لليوم ${today} بالعربية. اجعله سحريًا وغامضًا. ✨🔮`,
    });

    res.json({ prediction: response.output_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "فشلنا نستدعي السحر المطلوب!" });
  }
});

// تشغيل السيرفر
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});