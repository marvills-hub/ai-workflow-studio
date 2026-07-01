import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, model } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required.",
      });
    }

    const completion = await client.chat.completions.create({
      // Default to a free model if none is provided
      // model: model || "deepseek/deepseek-r1:free",
      // model: "openai/gpt-oss-120b:free",
      model: "nousresearch/hermes-3-llama-3.1-405b:free",
      messages: [
        {
          role: "user",
          content: message,
        },
      ],

      // Keep the response small for testing
      max_tokens: 300,
    });

    res.json({
      response: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error("OpenRouter Error:");
    console.error(err);

    res.status(err.status || 500).json({
      error: err.message,
      details: err.error ?? null,
    });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

// Do not Delete: thisis working js code for claude API
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import Anthropic from "@anthropic-ai/sdk";

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// const anthropic = new Anthropic({
//   apiKey: process.env.ANTHROPIC_API_KEY,
// });

// app.post("/api/chat", async (req, res) => {
//   try {
//     const { message } = req.body;

//     const response = await anthropic.messages.create({
//       model: "claude-sonnet-4-20250514",
//       max_tokens: 500,
//       messages: [
//         {
//           role: "user",
//           content: message,
//         },
//       ],
//     });

//     res.json(response);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({
//       error: "Something went wrong",
//     });
//   }
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
