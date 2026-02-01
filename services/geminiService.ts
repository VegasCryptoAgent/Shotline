
import { GoogleGenAI, Type } from "@google/genai";

export const generateSiteConcept = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Act as a world-class creative director at a high-end web agency. 
    The user wants a website concept for: "${prompt}". 
    Generate a detailed creative concept including a name, a color palette (hex codes), the vibe, and a persuasive description.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          palette: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 4-5 hex colors"
          },
          vibe: { type: Type.STRING, description: "One word or short phrase describing the energy" },
          description: { type: Type.STRING, description: "A two-sentence pitch for the vision" }
        },
        required: ["name", "palette", "vibe", "description"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};
