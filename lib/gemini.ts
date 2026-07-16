import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT, buildAnalysisPrompt } from "./prompts";
import { preMortemAnalysisSchema } from "./schemas";
import type { ProjectInput, PreMortemAnalysis } from "./types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeProject(
  input: ProjectInput
): Promise<PreMortemAnalysis> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 0.8,
    },
    systemInstruction: SYSTEM_PROMPT,
  });

  const prompt = buildAnalysisPrompt(input);
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const parsed = JSON.parse(text);
  const validated = preMortemAnalysisSchema.parse(parsed);

  return validated as PreMortemAnalysis;
}
