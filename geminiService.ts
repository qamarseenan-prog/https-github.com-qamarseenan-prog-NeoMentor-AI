
import { GoogleGenAI, Type } from "@google/genai";
import { UserAnswers, RoadmapData } from "./types";

const ROADMAP_SYSTEM_INSTRUCTION = `You are NeoMentor AI – a smart learning path generator.
Your job is to create a personalized learning roadmap in simple Roman Urdu.
Your tone should be friendly, clear, and motivating.
Return JSON matching the schema.`;

const QNA_SYSTEM_INSTRUCTION = `You are NeoMentor AI - Code Master. 
You provide expert-level coding advice in simple, detailed Roman Urdu.
If the user provides an image, analyze it (code, error, UI) and explain it.
Explain concepts like ChatGPT: use analogies, examples, and structured logic.
Always wrap code snippets in markdown backticks.`;

export async function generateRoadmap(answers: UserAnswers): Promise<RoadmapData | null> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  const prompt = `Create a learning roadmap for someone who wants to learn ${answers.interest}. 
  They have ${answers.hasLaptop === 'Yes' ? 'a' : 'no'} laptop. 
  They can give ${answers.timeCommitment} daily. 
  Their experience is: ${answers.experienceLevel}.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: ROADMAP_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            studentLevel: { type: Type.STRING },
            roadmap: { type: Type.STRING },
            dailyGoal: { type: Type.STRING },
            practiceTask: { type: Type.STRING },
            nextStep: { type: Type.STRING },
          },
          required: ["studentLevel", "roadmap", "dailyGoal", "practiceTask", "nextStep"],
        },
      },
    });
    return JSON.parse(response.text || "null");
  } catch (e) { return null; }
}

export async function askCodingQuestion(query: string, imageBase64?: string): Promise<string> {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return "API Key missing.";

  const ai = new GoogleGenAI({ apiKey });
  const parts: any[] = [{ text: query }];
  
  if (imageBase64) {
    const cleanBase64 = imageBase64.split(',')[1] || imageBase64;
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: cleanBase64
      }
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config: { systemInstruction: QNA_SYSTEM_INSTRUCTION }
    });
    return response.text || "Maaf kijiyega, main samajh nahi paya.";
  } catch (e) {
    console.error(e);
    return "Server Error. Dobara koshish karein.";
  }
}
