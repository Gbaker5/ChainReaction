import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await client.responses.create({
      model: "gpt-5.5",
      input: message,
    });

    res.json({ output: response.output_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error talking to OpenAI" });
  }
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
}); 