import { GoogleGenAI, Type } from "@google/genai";
import { Language, Mode, Proficiency, Feedback } from "../types";

// Initialize the API client
// Note: We are assuming process.env.API_KEY is available.
// In a real app, we would handle missing keys more gracefully in the UI.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-3-flash-preview';

export const generateTutorResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  message: string,
  language: Language,
  proficiency: Proficiency,
  mode: Mode
): Promise<string> => {
  if (!apiKey) return "API Key missing. Please check your environment configuration.";

  const systemInstruction = `
    You are an expert ${language} language tutor. 
    Your student's proficiency level is: ${proficiency}.
    Current learning mode: ${mode}.
    
    Guidelines:
    1. Reply in ${language}.
    2. If the mode is 'Structured Lesson', allow the user to guide the topic but introduce grammatical concepts gently.
    3. If the mode is 'Casual Chat', keep the conversation natural and engaging.
    4. Keep responses concise (under 100 words) to encourage back-and-forth interaction.
    5. Adjust your vocabulary complexity to match the ${proficiency} level.
  `;

  try {
    const chat = ai.chats.create({
      model: MODEL_NAME,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm having trouble responding right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error connecting to the tutor.";
  }
};

export const analyzeUserMessage = async (
  message: string,
  language: Language
): Promise<Feedback | null> => {
  if (!apiKey || message.length < 3) return null;

  const prompt = `
    Analyze the following sentence written by a student learning ${language}: "${message}".
    
    Determine if there are any grammatical, syntactical, or vocabulary errors.
    If the sentence is perfect, provide positive reinforcement.
    
    Return a JSON object with this schema:
    {
      "correction": "The corrected sentence (or the original if correct)",
      "explanation": "Brief explanation of the error or why it was good (in English)",
      "type": "grammar" | "vocabulary" | "syntax" | "praise",
      "tone": "encouraging"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            correction: { type: Type.STRING },
            explanation: { type: Type.STRING },
            type: { type: Type.STRING, enum: ["grammar", "vocabulary", "syntax", "praise"] },
            tone: { type: Type.STRING }
          },
          required: ["correction", "explanation", "type"]
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return {
        originalText: message,
        correction: data.correction,
        explanation: data.explanation,
        type: data.type,
        tone: data.tone || 'encouraging'
      };
    }
    return null;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};

export const generateGoals = async (
  language: Language,
  proficiency: Proficiency
): Promise<string[]> => {
  if (!apiKey) return ["Learn basic greetings", "Practice present tense verbs", "Expand food vocabulary"];

  const prompt = `Generate 3 specific, actionable language learning goals for a ${proficiency} student learning ${language}. Return a JSON array of strings.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    if (response.text) {
      return JSON.parse(response.text);
    }
    return ["Master common phrases", "Improve pronunciation", "Learn 50 new words"];
  } catch (e) {
    return ["Master common phrases", "Improve pronunciation", "Learn 50 new words"];
  }
};
