import { GoogleGenAI } from "@google/genai";
import { NewsItem } from '../types';

// Mock Data for Fallbacks
const MOCK_NEWS: NewsItem[] = [
  {
    id: 'mock-1',
    title: "Dopamine levels surge as weekend approaches",
    summary: "Market analysis indicates a strong bullish trend in anticipation of leisure activities.",
    timestamp: "2 mins ago"
  },
  {
    id: 'mock-2',
    title: "Cortisol correction: Stress management techniques proving effective",
    summary: "Investors are seeing a drop in volatility after adopting mindfulness protocols.",
    timestamp: "15 mins ago"
  },
  {
    id: 'mock-3',
    title: "Serotonin stability index reaches all-time high",
    summary: "Consistent sleep patterns and dietary improvements are stabilizing the emotional market.",
    timestamp: "1 hour ago"
  }
];

const MOCK_MARKET_DATA = [
  { symbol: 'BTC', price: '$69,823.67', change: -1.30, volume: '$49.40B', marketCap: '$1.39T' },
  { symbol: 'ETH', price: '$2,097.85', change: 0.72, volume: '$24.79B', marketCap: '$253.28B' },
  { symbol: 'BNB', price: '$636.76', change: -0.70, volume: '$1.79B', marketCap: '$86.69B' },
  { symbol: 'XRP', price: '$1.45', change: 0.33, volume: '$3.54B', marketCap: '$87.87B' },
  { symbol: 'SOL', price: '$86.30', change: -0.68, volume: '$3.84B', marketCap: '$48.94B' },
  { symbol: 'ADA', price: '$0.268', change: -1.36, volume: '$554.26M', marketCap: '$9.67B' },
  { symbol: 'DOGE', price: '$0.09581', change: -0.77, volume: '$874.67M', marketCap: '$16.14B' },
  { symbol: 'AVAX', price: '$8.99', change: -1.43, volume: '$234.77M', marketCap: '$3.88B' },
  { symbol: 'DOT', price: '$1.31', change: -2.09, volume: '$108.99M', marketCap: '$2.17B' },
  { symbol: 'LINK', price: '$8.77', change: -0.34, volume: '$615.52M', marketCap: '$6.20B' }
];

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing. Using mock data.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const fetchMarketInsights = async (language: string = 'en'): Promise<NewsItem[]> => {
  const ai = getClient();
  
  if (!ai) {
    return MOCK_NEWS;
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      Generate 3 short, witty, and insightful "financial news style" headlines and summaries 
      but for human psychology, mental health, and emotions. 
      Treat emotions like stock market assets (e.g., Dopamine, Serotonin, Focus, Anxiety).
      
      IMPORTANT: The output must be in the "${language}" language.
      
      Return valid JSON array of objects with keys: "title" (string), "summary" (string).
      Do not include markdown code blocks.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    const data = JSON.parse(text);
    
    // transform to NewsItem
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.map((item: any, index: number) => ({
      id: `gemini-${index}-${Date.now()}`,
      title: item.title,
      summary: item.summary,
      timestamp: index === 0 ? "Just now" : `${index * 15 + 5} mins ago`
    }));

  } catch (error: any) {
    // Log error but return mock data for user experience
    console.warn("Failed to fetch insights (using fallback):", error.message || error);
    return MOCK_NEWS;
  }
};

export const chatWithGemini = async (history: { role: string; parts: { text: string }[] }[], message: string, language: string = 'en') => {
  const ai = getClient();
  if (!ai) return "I am running in demo mode. Please configure your API Key to chat with me!";

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history,
      config: {
        systemInstruction: `You are a helpful, witty, and professional customer support agent for Psychology Trade, a crypto trading platform that also tracks mental attributes. You can help users with navigation, explaining concepts, and general crypto inquiries. Keep your answers concise and helpful. IMPORTANT: ALWAYS Respond in ${language}.`,
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error: any) {
    console.error("Chat error:", error);
    if (error.status === 429 || (error.message && error.message.includes('429'))) {
       return "I'm currently experiencing high traffic volume. Please try asking me again in a few moments.";
    }
    return "I'm having a little trouble connecting to the network right now. Please try again in a moment.";
  }
};

export const fetchLiveMarketData = async () => {
  const ai = getClient();
  if (!ai) return MOCK_MARKET_DATA;

  try {
    // We fetch a batch of major coins to update the UI
    const prompt = `
      Find the current real-time price, 24h change percentage, 24h volume (formatted string e.g. 1.2B), and market cap (formatted string e.g. 1.5T) for the following tokens:
      BTC, ETH, USDT, BNB, SOL, XRP, DOGE, ADA, AVAX, DOT.
      
      Return the data as a JSON array of objects with keys: "symbol", "price" (string with $), "change" (number), "volume", "marketCap".
      Ensure the data is accurate and up-to-date using Google Search.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) return MOCK_MARKET_DATA;
    return JSON.parse(text);
  } catch (error: any) {
    console.warn("Market data fetch error (using fallback):", error.message || error);
    // Return mock data so the UI isn't broken
    return MOCK_MARKET_DATA;
  }
};