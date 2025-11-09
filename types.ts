
export enum InvestorProfile {
  Conservative = 'Conservative',
  Moderate = 'Moderate',
  Aggressive = 'Aggressive',
}

export type Page = 'dashboard' | 'settings' | 'subscription' | 'legal';

export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
}

export interface Trade {
  id: string;
  symbol: string;
  name: string;
  action: 'BUY' | 'SELL' | 'HOLD';
  quantity: number;
  price: number;
  timestamp: Date;
  status: 'Filled' | 'Pending' | 'Failed';
}

export interface AnalysisResult {
  symbol?: string;
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  reasoning: string;
  stopLoss: number | null;
  targetPrice: number | null;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  avatar?: 'faq' | 'ai' | 'system';
}

export interface MarketNewsItem {
    symbol: string;
    headline: string;
    summary: string;
    source: string;
    timestamp: string;
}

export type LanguageCode = 'en' | 'es' | 'fr' | 'pt' | 'it' | 'de' | 'nl' | 'ar' | 'zh' | 'ja' | 'hi';