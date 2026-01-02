
import { GoogleGenAI, Type } from "@google/genai";
import { Quiz } from "../types";

export const generateQuizFromContent = async (videoUrl: string): Promise<Quiz> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Using gemini-3-flash-preview for fast reasoning and googleSearch tool for real-time video context
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the YouTube video at this URL: ${videoUrl}. 
    
    CRITICAL INSTRUCTIONS:
    1. Detect the primary language used in the video.
    2. Generate the quiz title, questions, options, and explanations STRICTLY in that same primary language.
    3. Generate a high-quality multiple-choice quiz (5 questions) based on key concepts from the video.
    4. If this is a repeat request, try to focus on different aspects of the video to provide variety.
    5. The response must be valid JSON according to the schema.`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the video found" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctAnswerIndex: { type: Type.NUMBER },
                explanation: { type: Type.STRING }
              },
              required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
            }
          }
        },
        required: ["title", "questions"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No quiz content generated from the provided URL.");
  
  return JSON.parse(text) as Quiz;
};
