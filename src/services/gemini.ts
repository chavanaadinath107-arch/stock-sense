import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const explainTerm = async (term: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Explain the stock market term "${term}" for a complete beginner. Use simple analogies and keep it concise.`,
  });
  return response.text;
};

export const generateQuiz = async (topic: string = "general stock market"): Promise<QuizQuestion[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 multiple-choice questions about ${topic} for beginners. Return as a JSON array.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
            explanation: { type: Type.STRING },
          },
          required: ["question", "options", "correctAnswer", "explanation"],
        },
      },
    },
  });
  return JSON.parse(response.text);
};

export const getChatResponse = async (history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "You are a friendly and expert stock market tutor for beginners. Explain complex concepts simply. Never give financial advice, always include a disclaimer that this is for educational purposes.",
    },
  });

  // The chat.sendMessage expects a single message string, but we can't easily pass history to it in the simple create call if we want to maintain context manually or use the chat object.
  // Actually, ai.chats.create allows passing history.
  
  const activeChat = ai.chats.create({
    model: "gemini-3-flash-preview",
    history: history.slice(0, -1), // All but the last one
    config: {
      systemInstruction: "You are a friendly and expert stock market tutor for beginners. Explain complex concepts simply. Never give financial advice, always include a disclaimer that this is for educational purposes.",
    }
  });

  const lastMessage = history[history.length - 1].parts[0].text;
  const response = await activeChat.sendMessage({ message: lastMessage });
  return response.text;
};
