
import { GoogleGenAI, Type } from "@google/genai";
import type { MenuItem } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const menuSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "The name of the menu item."
      },
      description: {
        type: Type.STRING,
        description: "A brief, enticing description of the menu item."
      },
      price: {
        type: Type.STRING,
        description: "The price of the item, including currency symbol (e.g., $4.50)."
      },
    },
    required: ["name", "description", "price"],
  },
};

export const generateMenu = async (prompt: string): Promise<MenuItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on the following request, generate a list of creative cafe menu items: "${prompt}"`,
      config: {
        systemInstruction: "You are an AI assistant for 'The Artisan Roast' cafe. Your task is to generate menu items based on user requests. Always respond in the requested JSON format. Be creative and descriptive with the menu items.",
        responseMimeType: "application/json",
        responseSchema: menuSchema,
      },
    });

    const jsonText = response.text.trim();
    const menuItems = JSON.parse(jsonText);
    
    // Basic validation
    if (!Array.isArray(menuItems)) {
        throw new Error("API did not return an array.");
    }
    
    return menuItems as MenuItem[];
  } catch (error) {
    console.error("Error generating menu:", error);
    throw new Error("Failed to generate menu. Please try again.");
  }
};
