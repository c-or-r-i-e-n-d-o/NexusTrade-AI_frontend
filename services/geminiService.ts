import { GoogleGenAI, Type } from '@google/genai';
import { InvestorProfile, AnalysisResult, ChatMessage, MarketNewsItem } from '../types';
import { MOCKED_MARKET_NEWS } from '../constants';


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });


const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        recommendation: {
            type: Type.STRING,
            description: "Trading recommendation: BUY, SELL, or HOLD.",
        },
        confidence: {
            type: Type.NUMBER,
            description: "Confidence level for the recommendation, from 0.0 to 1.0.",
        },
        reasoning: {
            type: Type.STRING,
            description: "A brief, professional explanation for the recommendation, considering market data and potential 'black swan' events.",
        },
        stopLoss: {
            type: Type.NUMBER,
            description: "Suggested stop-loss price. Null if not applicable (e.g., for HOLD).",
        },
        targetPrice: {
            type: Type.NUMBER,
            description: "Suggested target price for profit-taking. Null if not applicable.",
        },
    },
    required: ["recommendation", "confidence", "reasoning"],
};

export const getTradingAnalysis = async (symbol: string, profile: InvestorProfile): Promise<AnalysisResult> => {
    const prompt = `
    You are a world-class financial analysis bot named NexusTrade.
    Analyze the asset with ticker symbol: ${symbol}.
    Your analysis must account for fundamentals, technical indicators, recent market performance, and crucially, potential "black swan" events derived from international news, geopolitical shifts, and macroeconomic variables.
    Based on your comprehensive analysis, provide a trading recommendation for an investor with a '${profile}' risk profile.
    Generate a response in JSON format according to the provided schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.5,
            },
        });

        const jsonString = response.text.trim();
        const result: AnalysisResult = JSON.parse(jsonString);
        result.symbol = symbol;
        return result;

    } catch (error) {
        console.error("Error fetching trading analysis from Gemini:", error);
        throw new Error("Failed to communicate with the AI analysis service.");
    }
};

export const getCustomerSupportResponse = async (query: string, history: ChatMessage[]): Promise<string> => {
    const formattedHistory = history
        .map(msg => `${msg.sender}: ${msg.text}`)
        .join('\n');

    const prompt = `
    You are a friendly and helpful customer support agent for NexusTrade AI®, an automated investment bot.
    Your tone should be professional yet approachable. Keep your answers concise and to the point.
    Do not provide financial advice.
    Current conversation history:
    ${formattedHistory}
    
    User's latest question: "${query}"
    
    Your response:
    `;

    try {
         const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
             config: {
                temperature: 0.7,
                maxOutputTokens: 150,
            },
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error fetching customer support response from Gemini:", error);
        return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again in a moment.";
    }
}


export const getMarketNews = async (symbols: string[]): Promise<MarketNewsItem[]> => {
    // In a real application, you would make a call to the Gemini API
    // with a prompt asking for the latest news for the given symbols.
    // For this demo, we'll return mocked data.
    console.log("Fetching market news for symbols:", symbols);
    
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(MOCKED_MARKET_NEWS);
        }, 1000); // Simulate network delay
    });
};