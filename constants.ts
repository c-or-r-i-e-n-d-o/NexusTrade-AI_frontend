
import { Holding, InvestorProfile, AnalysisResult, MarketNewsItem } from './types';

export const INVESTOR_PROFILE_DETAILS = {
  [InvestorProfile.Conservative]: {
    title: 'Conservative',
    description: 'Prioritizes capital preservation with lower risk tolerance. Focuses on stable, blue-chip assets.',
  },
  [InvestorProfile.Moderate]: {
    title: 'Moderate',
    description: 'Seeks a balance between growth and risk. A diversified portfolio of equities and stable assets.',
  },
  [InvestorProfile.Aggressive]: {
    title: 'Aggressive',
    description: 'Aims for maximum returns, accepting higher risk. Focuses on growth stocks and volatile assets like crypto.',
  },
};

export const INITIAL_HOLDINGS: Holding[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', quantity: 10, avgPrice: 170.15, currentPrice: 172.50 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', quantity: 5, avgPrice: 300.80, currentPrice: 305.22 },
  { symbol: 'BTC', name: 'Bitcoin', quantity: 0.05, avgPrice: 42000.00, currentPrice: 43500.00 },
  { symbol: '7201.T', name: 'Nissan Motor Co.', quantity: 100, avgPrice: 550.00, currentPrice: 545.50 },
];

export const STOCK_SYMBOLS = ['NVDA', 'TSLA', 'GOOGL', 'AMZN', 'META', 'ETH', 'SOL', '6758.T', '9984.T', 'AAPL', 'MSFT', 'BTC', '7201.T'];

export const SYMBOL_TO_NAME_MAP: Record<string, string> = {
    'AAPL': 'Apple Inc.',
    'MSFT': 'Microsoft Corp.',
    'BTC': 'Bitcoin',
    '7201.T': 'Nissan Motor Co.',
    'NVDA': 'NVIDIA Corp.',
    'TSLA': 'Tesla, Inc.',
    'GOOGL': 'Alphabet Inc.',
    'AMZN': 'Amazon.com, Inc.',
    'META': 'Meta Platforms, Inc.',
    'ETH': 'Ethereum',
    'SOL': 'Solana',
    '6758.T': 'Sony Group Corp.',
    '9984.T': 'SoftBank Group Corp.'
};


export const MOCKED_ANALYSIS_RESULTS: AnalysisResult[] = [
  {
    recommendation: 'BUY',
    confidence: 0.85,
    reasoning: 'Strong earnings report and positive market sentiment. Technical indicators show a bullish trend.',
    stopLoss: 180.50,
    targetPrice: 210.00
  },
  {
    recommendation: 'HOLD',
    confidence: 0.60,
    reasoning: 'Market is showing volatility. While fundamentals are strong, waiting for a clearer trend is advised.',
    stopLoss: null,
    targetPrice: null
  },
  {
    recommendation: 'SELL',
    confidence: 0.78,
    reasoning: 'Negative international news impacting the supply chain. A short-term downturn is likely.',
    stopLoss: null,
    targetPrice: 140.00
  }
];

export const MOCKED_MARKET_NEWS: MarketNewsItem[] = [
    {
        symbol: 'AAPL',
        headline: "Apple Unveils New AI Features for iPhone, Market Reacts Positively",
        summary: "During its annual developers' conference, Apple announced a suite of on-device AI capabilities, which analysts believe could trigger a new upgrade cycle.",
        source: "Financial Times",
        timestamp: "2h ago"
    },
    {
        symbol: 'MSFT',
        headline: "Microsoft Deepens Partnership with OpenAI, Announces New Enterprise Tools",
        summary: "Microsoft is expanding its Azure cloud services with more powerful AI models, aiming to capture a larger share of the enterprise AI market.",
        source: "Reuters",
        timestamp: "5h ago"
    },
    {
        symbol: 'BTC',
        headline: "Bitcoin Volatility Increases Amid Regulatory Uncertainty in Asia",
        summary: "Recent statements from regulators have caused short-term price swings. However, long-term institutional adoption continues to show a positive trend.",
        source: "CoinDesk",
        timestamp: "1h ago"
    },
    {
        symbol: '7201.T',
        headline: "Nissan Announces EV Expansion Plans for European Market",
        summary: "Nissan Motor Co. has committed to investing billions in new electric vehicle production lines to compete with emerging players in the region.",
        source: "Nikkei Asia",
        timestamp: "8h ago"
    },
     {
        symbol: 'NVDA',
        headline: "Nvidia Stock Hits All-Time High on Strong Data Center Demand",
        summary: "Unprecedented demand for its AI chips has led to another record-breaking quarter for Nvidia, with analysts raising price targets across the board.",
        source: "Bloomberg",
        timestamp: "3h ago"
    }
];