import { GoogleGenerativeAI } from "@google/generative-ai";

// Ensure you have VITE_GEMINI_API_KEY in your .env file
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function moderateContent(text, type = "text") {
    if (!API_KEY) {
        console.warn("Gemini API Key is missing. Moderation is disabled (unsafe by default in production, safe for dev/demo if intended).");
        return { isSafe: true, reason: "Moderation disabled (No API Key)" };
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      You are a strict content moderator for a university Valentine's app.
      Analyze the following text: "${text}"
      
      Rules:
      1. No hate speech, bullying, or harassment.
      2. No explicit sexual content (keep it PG-13/romantic).
      3. No personal attacks.
      4. Allow romantic, friendly, and appreciative messages.
      
      Return ONLY a JSON object:
      {
        "isSafe": boolean,
        "reason": "short explanation if unsafe, else empty string"
      }
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const textResponse = response.text();

        // Clean up potential markdown code blocks
        const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(jsonString);

    } catch (error) {
        console.error("Moderation error:", error);
        // Fail safe: if moderation fails, we block or allow? 
        // Usually block in strict environments, but for demo we might allow or show error.
        // Prompt says "Block submission if isSafe is false". If error, maybe return false.
        return { isSafe: false, reason: "Moderation service unavailable. Please try again." };
    }
}
