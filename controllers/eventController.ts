import { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { EventSearch } from '../models/EventSearch';

let aiInstance: GoogleGenAI | null = null;

const getAI = () => {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables.');
    }
    // Masked log for debugging without exposing the full key
    const maskedKey = apiKey.length > 8 ? `${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}` : '***';
    console.log(`Initializing AI with key: ${maskedKey}`);
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export const generateEventPlan = async (req: Request, res: Response) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Please provide a description for your event.' });
  }

  let attempts = 0;
  const maxAttempts = 2;

  while (attempts < maxAttempts) {
    try {
      const ai = getAI();
      const model = 'gemini-3-flash-preview';
      const systemInstruction = `
        You are a professional AI Event Concierge. 
        Analyze the user's event request and provide a specific venue suggestion, location, cost estimate, and justification.
        
        CRITICAL: Your response MUST be a single, valid JSON object. 
        DO NOT include markdown formatting like \`\`\`json or any text before/after the JSON.
        
        JSON Structure:
        {
          "venueName": "Name of the venue",
          "location": "City, State or Region",
          "estimatedCost": "$X,XXX - $X,XXX",
          "whyItFits": "A detailed 2-3 sentence explanation of why this venue matches the user's budget and requirements."
        }
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json'
        }
      });

      const text = response.text?.trim() || '';
      
      // Clean potential markdown or extra text
      let jsonStr = text;
      if (text.includes('```')) {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) jsonStr = match[0];
      }

      const result = JSON.parse(jsonStr);

      // Validate required fields
      if (!result.venueName || !result.location || !result.estimatedCost || !result.whyItFits) {
        throw new Error('Incomplete data from AI');
      }

      // Save to DB
      const newSearch = new EventSearch({
        prompt,
        response: result
      });
      await newSearch.save();

      return res.json(newSearch);
    } catch (error: any) {
      attempts++;
      const apiKey = process.env.GEMINI_API_KEY || '';
      const maskedKey = apiKey.length > 8 ? `${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}` : '***';
      console.error(`Attempt ${attempts} failed with key ${maskedKey}:`, error.message);
      if (attempts >= maxAttempts) {
        return res.status(500).json({ 
          error: 'The AI is having trouble planning this right now. Please try a different prompt or try again later.',
          details: error.message,
          debugInfo: {
            maskedKeyUsed: maskedKey
          }
        });
      }
    }
  }
};

export const getHistory = async (req: Request, res: Response) => {
  try {
    const history = await EventSearch.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (error: any) {
    console.error('History Fetch Error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};
