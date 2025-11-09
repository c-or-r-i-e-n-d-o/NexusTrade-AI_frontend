
import React, { useState } from 'react';
import { Holding, Trade, AnalysisResult } from '../types';
import MetricCard from './shared/MetricCard';
import PortfolioChart from './shared/PortfolioChart';
import HoldingsTable from './shared/HoldingsTable';
import MarketNews from './MarketNews';
import { useTranslations } from '../lib/i18n';
import { 
    PowerIcon, 
    BeakerIcon, 
    ArrowPathIcon, 
    ExclamationTriangleIcon,
    WalletIcon,
    ArrowTrendingUpIcon,
    PresentationChartLineIcon,
    ComputerDesktopIcon,
    CalendarDaysIcon,
    ReceiptPercentIcon
} from './shared/icons/Icons';

interface DashboardProps {
  isBotActive: boolean;
  setIsBotActive: (active: boolean) => void;
  portfolioValue: number;
  holdings: Holding[];
  tradeHistory: Trade[];
  lastAnalysis: AnalysisResult | null;
  isAnalyzing: boolean;
  error: string | null;
  monthlyPL: number;
  estCommission: number;
}

const TradeHistory: React.FC<{ trades: Trade[] }> = ({ trades }) => {
  const t = useTranslations();
  return (
    <div className="bg-gray-800/50 rounded-lg shadow-lg p-6 backdrop-blur-sm border border-gray-700/50">
      <h3 className="text-lg font-semibold text-white mb-4">{t('dashboard.tradeHistory.title')}</h3>
      <div className="overflow-y-auto h-64 pr-2">
        {trades.length === 0 ? (
          <p className="text-gray-400 text-center mt-8">{t('dashboard.tradeHistory.noTrades')}</p>
        ) : (
          <ul className="space-y-3">
            {trades.map(trade => (
              <li key={trade.id} className="flex justify-between items-center text-sm p-2 rounded-md hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <span className={`font-bold ${trade.action === 'BUY' ? 'text-green-400' : 'text-red-400'}`}>
                    {t(`tradeAction.${trade.action}`)}
                  </span>
                  <div className="truncate">
                    <span className="font-semibold text-white" title={trade.name}>{trade.name}</span>
                    <span className="text-gray-400 ml-1.5">({trade.symbol})</span>
                  </div>
                  <span className="text-gray-400">x{trade.quantity}</span>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-white">${trade.price.toFixed(2)}</p>
                  <p className="text-gray-500 text-xs">{trade.timestamp.toLocaleTimeString()}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const AIAnalysisCard: React.FC<{ analysis: AnalysisResult | null, isAnalyzing: boolean, error: string | null }> = ({ analysis, isAnalyzing, error }) => {
  const t = useTranslations();
  return (
    <div className="bg-gray-800/50 rounded-lg shadow-lg p-6 flex flex-col justify-between min-h-[22rem] backdrop-blur-sm border border-gray-700/50">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BeakerIcon />
            {t('dashboard.aiAnalysis.title')}
            {isAnalyzing && <ArrowPathIcon className="animate-spin" />}
        </h3>
        {error && (
            <div className="my-auto text-center text-red-400">
                <ExclamationTriangleIcon className="mx-auto h-8 w-8" />
                <p className="font-semibold mt-2">{t('dashboard.aiAnalysis.errorTitle')}</p>
                <p className="text-sm">{t('dashboard.aiAnalysis.errorMessage')}</p>
            </div>
        )}
        {!error && !analysis && (
            <div className="my-auto text-center text-gray-400">
                <p>{t('dashboard.aiAnalysis.activateBot')}</p>
            </div>
        )}
        {analysis && (
            <div>
                <div className="text-center mb-4">
                    <p className="text-sm text-gray-400">{t('dashboard.aiAnalysis.recommendationFor')} <span className="font-bold text-white">{analysis.symbol}</span></p>
                    <p className={`text-3xl font-bold tracking-wider ${analysis.recommendation === 'BUY' ? 'text-green-400' : analysis.recommendation === 'SELL' ? 'text-red-400' : 'text-yellow-400'}`}>
                        {t(`tradeAction.${analysis.recommendation}`)}
                    </p>
                    <p className="text-xs text-gray-500">{t('dashboard.aiAnalysis.confidence')}: {(analysis.confidence * 100).toFixed(0)}%</p>
                </div>
                <p className="text-sm text-gray-300 mb-4 bg-gray-900/50 p-3 rounded-md border border-gray-700">{analysis.reasoning}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-gray-900/50 p-2 rounded-md">
                        <p className="text-gray-400 text-xs">{t('dashboard.aiAnalysis.stopLoss')}</p>
                        <p className="font-semibold text-white">{analysis.stopLoss ? `$${analysis.stopLoss.toFixed(2)}` : t('common.na')}</p>
                    </div>
                    <div className="bg-gray-900/50 p-2 rounded-md">
                        <p className="text-gray-400 text-xs">{t('dashboard.aiAnalysis.targetPrice')}</p>
                        <p className="font-semibold text-white">{analysis.targetPrice ? `$${analysis.targetPrice.toFixed(2)}` : t('common.na')}</p>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};


const Dashboard: React.FC<DashboardProps> = ({
  isBotActive, setIsBotActive, portfolioValue, holdings, tradeHistory, lastAnalysis, isAnalyzing, error, monthlyPL, estCommission
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const t = useTranslations();

  const startingValueForMonthlyPL = portfolioValue - monthlyPL;
  const monthlyPLPercentage = startingValueForMonthlyPL !== 0 ? (monthlyPL / startingValueForMonthlyPL * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
        <button
          onClick={() => setIsBotActive(!isBotActive)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto ${
            isBotActive ? 'bg-red-600 hover:bg-red-700 shadow-red-500/30' : 'bg-green-600 hover:bg-green-700 shadow-green-500/30'
          }`}
        >
          <PowerIcon />
          {isBotActive ? t('dashboard.deactivateBot') : t('dashboard.activateBot')}
        </button>
      </div>
      
      <div className="bg-blue-900/30 border border-blue-700/50 text-blue-200 px-4 py-3 rounded-lg relative text-sm" role="alert">
        <strong className="font-bold">{t('dashboard.informationalDisclaimer.title')} </strong>
        <span className="block sm:inline">{t('dashboard.informationalDisclaimer.text')}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard icon={<WalletIcon />} title={t('dashboard.metrics.portfolioValue')} value={`$${portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} />
        <MetricCard icon={<ArrowTrendingUpIcon />} title={t('dashboard.metrics.change24h')} value="+$1,250.75" change="+1.8%" isPositive={true} />
        <MetricCard icon={<PresentationChartLineIcon />} title={t('dashboard.metrics.totalPL')} value="+$15,830.20" change="+12.5%" isPositive={true} />
        <MetricCard
            icon={<CalendarDaysIcon />}
            title={t('dashboard.metrics.monthlyPL')}
            value={`${monthlyPL >= 0 ? '+' : ''}$${monthlyPL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            change={`${monthlyPLPercentage.toFixed(2)}%`}
            isPositive={monthlyPL >= 0}
        />
        <MetricCard
            icon={<ReceiptPercentIcon />}
            title={t('dashboard.metrics.estCommissions')}
            value={`$${estCommission.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        />
        <MetricCard icon={<ComputerDesktopIcon />} title={t('dashboard.metrics.botStatus')} value={isBotActive ? t('dashboard.metrics.active') : t('dashboard.metrics.inactive')} statusColor={isBotActive ? 'text-green-400' : 'text-red-400'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-800/50 rounded-lg shadow-lg p-6 backdrop-blur-sm border border-gray-700/50">
                <h3 className="text-lg font-semibold text-white mb-4">{t('dashboard.portfolioPerformance')}</h3>
                <div className="h-80">
                    <PortfolioChart />
                </div>
            </div>
            <HoldingsTable holdings={holdings} selectedSymbol={selectedSymbol} onRowClick={setSelectedSymbol} />
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
            <AIAnalysisCard analysis={lastAnalysis} isAnalyzing={isAnalyzing} error={error} />
            <MarketNews holdings={holdings} selectedSymbol={selectedSymbol} />
            <TradeHistory trades={tradeHistory} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
