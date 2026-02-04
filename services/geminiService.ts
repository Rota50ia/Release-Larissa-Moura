
import { GoogleGenAI, Type } from "@google/genai";
import { Release, GeminiResponse } from "../types";

/**
 * Generates release notes by analyzing provided commit data.
 * Adheres to Gemini API guidelines: direct process.env.API_KEY usage, 
 * correct model selection for complex tasks, and use of .text getter.
 */
export const generateReleaseNotes = async (releaseData: Partial<Release>): Promise<GeminiResponse> => {
  // Initialize the GenAI client with the API key from the environment variable directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Analyze these commits and generate a professional release documentation.
    Project: ${releaseData.name}
    Version: ${releaseData.version}
    Commits: ${releaseData.commits?.join(', ') || 'No specific commits'}

    Return a structured JSON with:
    - summary: A clear executive summary of what this release brings.
    - changelog: An array of formatted bullet points.
    - suggestedName: A creative release codename based on the changes.
  `;

  try {
    // Using gemini-3-pro-preview for complex reasoning and documentation tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { 
              type: Type.STRING,
              description: 'Executive summary of the release.'
            },
            changelog: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of specific changes.'
            },
            suggestedName: { 
              type: Type.STRING,
              description: 'Creative name for this release.'
            }
          },
          required: ["summary", "changelog", "suggestedName"]
        }
      }
    });

    // Access the .text getter (not a method) to extract the JSON string.
    const text = response.text?.trim();
    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }
    
    return JSON.parse(text) as GeminiResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
