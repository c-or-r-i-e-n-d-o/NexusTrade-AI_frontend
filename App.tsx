
import React, { useState } from 'react';
import { InvestorProfile, Page, Trade, Holding, AnalysisResult } from './types';
import { INITIAL_HOLDINGS, STOCK_SYMBOLS, MOCKED_ANALYSIS_RESULTS, SYMBOL_TO_NAME_MAP } from './constants';
import { getTradingAnalysis } from './services/geminiService';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import Subscription from './components/Subscription';
import Legal from './components/Legal';
import SupportChat from './components/SupportChat';
import CookieConsent from './components/CookieConsent';
import Footer from './components/Footer';
import GeolocationBlocker from './components/GeolocationBlocker';
import { LocaleProvider } from './lib/i18n';

function MainApp() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [investorProfile, setInvestorProfile] = useState<InvestorProfile>(InvestorProfile.Moderate);
  const [isBotActive, setIsBotActive] = useState<boolean>(false);
  const [holdings, setHoldings] = useState<Holding[]>(INITIAL_HOLDINGS);
  const [tradeHistory, setTradeHistory] = useState<Trade[]>([]);
  const [lastAnalysis, setLastAnalysis] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [portfolioHistory, setPortfolioHistory] = useState<{ date: Date; value: number }[]>([
    { date: new Date(), value: 69976.10 } // Initial portfolio value based on constants
  ]);

  const portfolioValue = React.useMemo(() => {
    const assetsValue = holdings.reduce((acc, h) => acc + h.quantity * h.currentPrice, 0);
    const cash = 10000; // Assuming 10k cash
    return assetsValue + cash;
  }, [holdings]);

  React.useEffect(() => {
    setPortfolioHistory(prev => {
        if (prev.length > 0 && prev[prev.length - 1].value === portfolioValue) {
            return prev;
        }
        const newHistory = [...prev, { date: new Date(), value: portfolioValue }];
        if (newHistory.length > 30) {
            return newHistory.slice(newHistory.length - 30);
        }
        return newHistory;
    });
  }, [portfolioValue]);

  const { monthlyPL, estCommission } = React.useMemo(() => {
    if (portfolioHistory.length < 2) {
      return { monthlyPL: 0, estCommission: 0 };
    }
    const startValue = portfolioHistory[0].value;
    const currentValue = portfolioHistory[portfolioHistory.length - 1].value;
    const pl = currentValue - startValue;
    const commission = pl > 0 ? pl * 0.05 : 0;
    return { monthlyPL: pl, estCommission: commission };
  }, [portfolioHistory]);


  const runBotCycle = React.useCallback(async () => {
    if (!isBotActive) return;

    setIsAnalyzing(true);
    setError(null);
    const symbol = STOCK_SYMBOLS[Math.floor(Math.random() * STOCK_SYMBOLS.length)];
    const name = SYMBOL_TO_NAME_MAP[symbol] || symbol;
    
    try {
      const MOCK_MODE = true; 
      let analysis: AnalysisResult;

      if(MOCK_MODE) {
        analysis = MOCKED_ANALYSIS_RESULTS[Math.floor(Math.random() * MOCKED_ANALYSIS_RESULTS.length)];
        analysis.symbol = symbol; // assign random symbol
      } else {
        analysis = await getTradingAnalysis(symbol, investorProfile);
      }
      
      setLastAnalysis(analysis);

      const newTrade: Trade = {
        id: `trade-${Date.now()}`,
        symbol: symbol,
        name: name,
        action: analysis.recommendation,
        quantity: 1, // Simplified
        price: 150.00 + (Math.random() * 20 - 10), // a mock price
        timestamp: new Date(),
        status: 'Filled'
      };

      setTradeHistory(prev => [newTrade, ...prev].slice(0, 100));

    } catch (e) {
      console.error("Error running bot cycle:", e);
      setError("Failed to get analysis from AI. Please check your connection or API key.");
      setIsBotActive(false);
    } finally {
      setIsAnalyzing(false);
    }
  }, [isBotActive, investorProfile]);

  React.useEffect(() => {
    let intervalId: number | undefined;
    if (isBotActive) {
      runBotCycle(); 
      intervalId = window.setInterval(runBotCycle, 15000); 
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isBotActive, runBotCycle]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            isBotActive={isBotActive}
            setIsBotActive={setIsBotActive}
            portfolioValue={portfolioValue}
            holdings={holdings}
            tradeHistory={tradeHistory}
            lastAnalysis={lastAnalysis}
            isAnalyzing={isAnalyzing}
            error={error}
            monthlyPL={monthlyPL}
            estCommission={estCommission}
          />
        );
      case 'settings':
        return <Settings profile={investorProfile} setProfile={setInvestorProfile} />;
      case 'subscription':
        return <Subscription />;
      case 'legal':
        return <Legal />;
      default:
        return <Dashboard 
            isBotActive={isBotActive}
            setIsBotActive={setIsBotActive}
            portfolioValue={portfolioValue}
            holdings={holdings}
            tradeHistory={tradeHistory}
            lastAnalysis={lastAnalysis}
            isAnalyzing={isAnalyzing}
            error={error}
            monthlyPL={monthlyPL}
            estCommission={estCommission}
         />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow p-4 md:p-8 container mx-auto mb-20"> {/* Added margin-bottom for footer */}
        {renderPage()}
      </main>
      <SupportChat />
      <Footer />
      <CookieConsent />
    </div>
  );
}


export default function App() {
  return (
    <GeolocationBlocker>
      <LocaleProvider>
        <MainApp />
      </LocaleProvider>
    </GeolocationBlocker>
  );
}