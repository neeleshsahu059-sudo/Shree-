
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLoveNote = async (nickname: string): Promise<{ message: string; poem: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The nickname of my beloved is ${nickname}. Generate a deeply romantic, short New Year's message and a 4-line poem for her. Be poetic and emotional.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING, description: "A romantic short message" },
            poem: { type: Type.STRING, description: "A 4-line romantic poem" }
          },
          required: ["message", "poem"]
        }
      }
    });

    return JSON.parse(response.text || '{"message": "I love you forever.", "poem": "In the dance of stars, our love will play,\\nLeading us through each passing day,\\nHappy New Year to my heart\'s delight,\\nMy guiding star in the deepest night."}');
  } catch (error) {
    console.error("Gemini failed to ignite romance:", error);
    return {
      message: "You are the light of my life, the rhythm in my heart.",
      poem: "Roses are red, violets are blue,\nLife is a dream when I'm with you.\nAnother year starts with a kiss so sweet,\nYou make my world and my life complete."
    };
  }
};
