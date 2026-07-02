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

const MODELS = [
  "openai/gpt-oss-120b:free",
  "qwen/qwen2.5-7b-instruct:free",
  "mistralai/mistral-small-3.2-24b-instruct:free",
  "meta-llama/llama-3.1-8b-instruct:free",
];

async function askAI(messages) {
  let lastError;

  for (const model of MODELS) {
    try {
      const completion = await client.chat.completions.create({
        model,
        messages,
        max_tokens: 500,
      });

      return {
        model,
        response: completion.choices[0].message.content,
      };
    } catch (err) {
      console.log(`❌ ${model} failed`);
      lastError = err;
    }
  }

  throw lastError;
}

async function plannerAgent(prompt) {
  return askAI([
    {
      role: "system",
      content: `
        You are a Construction Planning Agent.
        Return markdown.
        Include:
        - Goal
        - Required Information
        - Tasks
        - Risks
      `,
    },
    {
      role: "user",
      content: prompt,
    },
  ]);
}

async function constructionAgent(plan) {
  return askAI([
    {
      role: "system",
      content: `
        You are a Construction Estimation Agent.
        Based on the project plan provide:
        - Materials
        - Equipment
        - Labor
        - Timeline
        Clearly mention assumptions.
      `,
    },
    {
      role: "user",
      content: plan,
    },
  ]);
}

async function reviewerAgent(report) {
  return askAI([
    {
      role: "system",
      content: `
        You are a Senior Construction QA Agent.
        Review the report.
        Check:
        - Missing details
        - Safety
        - Risks
        - Better recommendations
        Return a polished report.
      `,
    },
    {
      role: "user",
      content: report,
    },
  ]);
}

function combine(plan, estimate, review) {
  return `
  # 📋 Project Plan
  ${plan}
  ---
  # 🏗 Construction Report
  ${estimate}
  ---
  # ✅ QA Review
  ${review}
  `;
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }
    console.clear();
    console.log("🚀 New Construction Workflow");
    const plan = await plannerAgent(message);
    console.log("✅ Planner:", plan.model);
    const estimate = await constructionAgent(plan.response);
    console.log("✅ Estimator:", estimate.model);
    const review = await reviewerAgent(estimate.response);
    console.log("✅ Reviewer:", review.model);
    res.json({
      success: true,
      workflow: {
        planner: plan.model,
        estimator: estimate.model,
        reviewer: review.model,
      },
      response: combine(plan.response, estimate.response, review.response),
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 AI Workflow Server running on ${PORT}`);
});
