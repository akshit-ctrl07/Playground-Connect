"use server";

import { GoogleGenAI } from "@google/genai";
import type { PlanInput, GeneratedPlan } from "@/lib/types";

export async function generatePlayPlan(input: PlanInput): Promise<GeneratedPlan> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your .env.local file.");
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
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });

    const rawText = response.text ?? "";
    // Strip any accidental markdown fences
    const cleaned = rawText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    const plan = JSON.parse(cleaned) as GeneratedPlan;

    // Validate essential shape
    if (!plan.games || !Array.isArray(plan.games) || plan.games.length !== 3) {
      throw new Error("Unexpected response format from AI. Please try again.");
    }

    return plan;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Could not parse AI response. Please try again.");
    }
    throw error;
  }
}
