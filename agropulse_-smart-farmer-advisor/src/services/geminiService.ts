import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation, CropInput, PestReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export const geminiService = {
  async getCropRecommendations(location: string, landArea: number, soilType: string): Promise<Recommendation> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As a senior agricultural advisor, provide crop recommendations for a farm in ${location} with ${landArea} acres of ${soilType} soil. Include target crops, rationale, potential yield per acre, and estimated revenue.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            idealCrops: { type: Type.ARRAY, items: { type: Type.STRING } },
            rationale: { type: Type.STRING },
            potentialYield: { type: Type.STRING },
            estimatedRevenue: { type: Type.STRING }
          },
          required: ["idealCrops", "rationale", "potentialYield", "estimatedRevenue"]
        }
      }
    });

    try {
      return JSON.parse(response.text || "{}") as Recommendation;
    } catch (e) {
      console.error("Failed to parse gemini response", e);
      throw e;
    }
  },

  async analyzePest(description: string, imageUrl?: string): Promise<PestReport> {
    const parts: any[] = [{ text: `Analyze the following pest description and provide a report: ${description}. Include pest name, severity, and recommended action.` }];
    
    if (imageUrl) {
      // In a real app, you'd convert the image to base64
      // For this demo, we'll assume description is enough or handled by the caller
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            pestName: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["low", "medium", "high"] },
            recommendedAction: { type: Type.STRING }
          },
          required: ["pestName", "severity", "recommendedAction"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as PestReport;
  },

  async getMarketPredictor(crop: string): Promise<any> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Predict the market price trend for ${crop} for the next 6 months. Provide data for a line chart (month and price).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              month: { type: Type.STRING },
              price: { type: Type.NUMBER }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  }
};
