import { GoogleGenAI, Type } from "@google/genai";
import { Player, AnswersMap, MatchSuggestion } from '../types';
import { QUESTION_SETS } from '../constants';

const MODEL_NAME = "gemini-2.5-flash";

export class GeminiService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
        console.warn("Gemini API Key is missing. Matchmaking features will be disabled.");
    }
  }

  async getMatchSuggestions(players: Record<string, Player>, answers: AnswersMap): Promise<MatchSuggestion[]> {
    if (!this.ai) {
      throw new Error("API Key not configured");
    }

    // 1. Prepare data for the prompt
    // We need to format the players and their answers into a readable string for the model
    
    const playerData = Object.values(players).map(p => {
        const pAnswers = answers[p.id] || {};
        
        const answerTexts = Object.entries(pAnswers).map(([qId, ans]) => {
            const question = QUESTION_SETS.find(q => q.id === qId);
            const choice = question?.choices.find(c => c.id === ans.choiceId);
            return `  - Q: "${question?.text}" -> A: "${choice?.label}" (Tags: ${choice?.tags.join(', ')})`;
        }).join('\n');

        return `Player: ${p.name} (Age: ${p.ageRange}, Wants Match: ${p.wantsMatch}, Wants Stage: ${p.wantsStage})
Answers:
${answerTexts}
--------------------------------`;
    }).join('\n\n');

    const prompt = `
      You are an expert dating coach and matchmaker at a live singles event.
      
      Here is a list of players and their answers to compatibility questions:
      
      ${playerData}

      Task:
      Identify 3 potential couples who would be a good match based on their "vibe", values, and answers.
      Focus on those who have 'Wants Match' set to true, but you can include others if the match is perfect.
      Prioritize matches with overlapping values (e.g., spending habits, outfit vibes).

      Output JSON format strictly:
      [
        { "couple": "Name1 & Name2", "reason": "Short explanation of why", "score": 85 }
      ]
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                couple: { type: Type.STRING },
                reason: { type: Type.STRING },
                score: { type: Type.INTEGER }
              }
            }
          }
        }
      });

      const text = response.text;
      if (!text) return [];
      
      return JSON.parse(text) as MatchSuggestion[];

    } catch (error) {
      console.error("Gemini Matchmaking Error:", error);
      return [];
    }
  }
}

export const geminiService = new GeminiService();
