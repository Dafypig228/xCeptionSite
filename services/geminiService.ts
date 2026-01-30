import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are "PandaBot", the AI assistant for FTC Team 12345 "RoboCore".
Your team mascot is a Panda, and your aesthetic is Black & White tactical.

Key Team Intel:
- Mascot: Panda
- Base: Silicon Valley, CA
- Robot: "PandaBot V4" (Omni-directional, High-Velocity, Black & White livery)
- Status: Regional Finalists, Inspire Award Winners.

Tone:
- High-tech, minimalist, monochrome.
- Use phrases like "Panda link active," "Bamboo protocols engaged," "Data retrieved."
- Keep answers short, sharp, and cool.

If asked about the robot: Focus on speed, torque, and its black/white stealth design.
`;

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "CONNECTION INTERRUPTED.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ERROR: PANDA UPLINK FAILED.";
  }
};