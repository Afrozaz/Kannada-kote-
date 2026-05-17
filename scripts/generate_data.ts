import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function generateFortsData() {
  const model = "gemini-3-flash-preview";
  const prompt = `Create a comprehensive list of 15 major forts in Karnataka, India. 
  Include: Chitradurga, Bidar, Bijapur, Badami, Bellary, Savandurga, Madhugiri, Kittur, Srirangapatna, Mirjan, Gulbarga, Kavaledurga, Jamalabad, Raichur, and Manjarabad.
  
  For each fort, provide:
  - id (slug-style)
  - name
  - district
  - era (approximate time built)
  - history (2-3 professional sentences)
  - architecture (key architectural features)
  - googleMapsUrl (a link to search for this fort on Google Maps)
  - imagePrompt (Artistic illustration prompt: 'Painterly historical concept art of [Name] fort, Karnataka, [specific feature like granite hills or river-side], sunset lighting, high detail')

  Return as a valid JSON array.`;

  const result = await genAI.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            district: { type: Type.STRING },
            era: { type: Type.STRING },
            history: { type: Type.STRING },
            architecture: { type: Type.STRING },
            googleMapsUrl: { type: Type.STRING },
            imagePrompt: { type: Type.STRING }
          },
          required: ["id", "name", "district", "era", "history", "architecture", "googleMapsUrl", "imagePrompt"]
        }
      }
    }
  });

  console.log(result.text);
}

generateFortsData();
