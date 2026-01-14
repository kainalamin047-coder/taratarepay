
import { GoogleGenAI } from "@google/genai";

// Always use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAISupport = async (query: string, lang: 'en' | 'bn') => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful support assistant for TARATAREPAY, a task-earning platform. Answer this user query in ${lang === 'en' ? 'English' : 'Bengali'}: ${query}`,
      config: {
        systemInstruction: "User is an earner on the platform. Be polite and professional."
      }
    });
    // Access the text property directly (not a method) as per guidelines
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return lang === 'en' ? "Service unavailable. Try again later." : "পরিষেবাটি এখন উপলব্ধ নেই। পরে চেষ্টা করুন।";
  }
};

export const verifyTaskProof = async (imageB64: string, taskTitle: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: imageB64, mimeType: 'image/jpeg' } },
          { text: `Analyze this screenshot. Does it prove that the user completed the task: "${taskTitle}"? Respond with "VALID" or "INVALID" and a short reason.` }
        ]
      }
    });
    // Access the text property directly (not a method) as per guidelines
    return response.text;
  } catch (error) {
    return "Verification pending manual review.";
  }
};
