"use server";

import { GoogleGenAI, ApiError } from "@google/genai";
import type { PlanInput, GeneratedPlan } from "@/lib/types";

// Statuses worth retrying: 503 (service unavailable) and 429 (rate limit).
const RETRYABLE_STATUSES = new Set([429, 503]);
const MAX_RETRIES = 2;
const RETRY_DELAY_MS = 1500;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Translate raw API errors into messages safe to show users (no key, no internals).
function userFacingMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 503) {
      return "The AI service is temporarily unavailable. Please wait a moment and try again.";
    }
    if (error.status === 429) {
      return "Too many requests right now. Please wait a few seconds and try again.";
    }
    if (error.status === 401 || error.status === 403) {
      return "API authentication failed. Please check your Gemini API key configuration.";
    }
    if (error.status === 404) {
      return "The AI model is unavailable. Please contact support.";
    }
    // Any other HTTP error — surface status only, no internal detail
    return `The AI service returned an error (${error.status}). Please try again.`;
  }
  if (error instanceof SyntaxError) {
    return "Could not parse the AI response. Please try again.";
  }
  if (error instanceof Error) {
    // Re-throw our own structured messages unchanged; mask everything else
    const safe = [
      "GEMINI_API_KEY is not configured",
      "Unexpected response format",
    ];
    if (safe.some((s) => error.message.startsWith(s))) return error.message;
    return "Something went wrong generating your play plan. Please try again.";
  }
  return "An unexpected error occurred. Please try again.";
}

async function callGemini(ai: GoogleGenAI, prompt: string): Promise<string> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
      });
      return response.text ?? "";
    } catch (error) {
      lastError = error;

      const isRetryable =
        error instanceof ApiError && RETRYABLE_STATUSES.has(error.status);

      if (isRetryable && attempt < MAX_RETRIES) {
        // Exponential-ish back-off: 1.5 s, then 3 s
        await sleep(RETRY_DELAY_MS * (attempt + 1));
        continue;
      }

      // Not retryable, or retries exhausted — stop here
      break;
    }
  }

  throw lastError;
}

export async function generatePlayPlan(input: PlanInput): Promise<GeneratedPlan> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add it to your .env.local file."
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `You are a children's outdoor play coordinator specialising in traditional Indian games.
Given these constraints:
- Number of players: ${input.playerCount} children
- Age group: ${input.ageGroup}
- Space available: ${input.spaceAvailable}
- Time available: ${input.timeAvailable} minutes

Recommend exactly 3 suitable traditional Indian games that fit these constraints well.
Consider player count, age appropriateness, space requirements, and available time.

Return ONLY valid JSON with no markdown fences, no explanation, nothing else. The JSON must exactly match this schema:
{
  "sessionTitle": "A fun, creative session title",
  "totalDuration": ${input.timeAvailable},
  "games": [
    {
      "rank": 1,
      "name": "Game name",
      "whyRecommended": "1-2 sentences explaining why this game suits the given constraints",
      "players": "e.g. 10-20 players",
      "duration": 15,
      "setup": "Brief description of setup needed",
      "howToPlay": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
      "safetyTip": "One important safety tip for supervisors"
    }
  ],
  "supervisorNotes": "2-3 sentences of practical notes for the adult supervisor",
  "encouragementMessage": "An uplifting, fun message for the children (1-2 sentences)"
}`;

  try {
    const rawText = await callGemini(ai, prompt);
    const cleaned = rawText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const plan = JSON.parse(cleaned) as GeneratedPlan;

    if (!plan.games || !Array.isArray(plan.games) || plan.games.length !== 3) {
      throw new Error("Unexpected response format from AI. Please try again.");
    }

    return plan;
  } catch (error) {
    // Convert to a safe, user-facing message before it crosses the server→client boundary
    throw new Error(userFacingMessage(error));
  }
}
