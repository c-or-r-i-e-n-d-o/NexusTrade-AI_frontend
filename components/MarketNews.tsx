
import React, { useState, useEffect, useMemo } from 'react';
import { getMarketNews } from '../services/geminiService';
import { MarketNewsItem, Holding } from '../types';
import { NewspaperIcon, ArrowPathIcon } from './shared/icons/Icons';
import { useTranslations } from '../lib/i18n';

interface MarketNewsProps {
    holdings: Holding[];
    selectedSymbol: string | null;
}

const MarketNews: React.FC<MarketNewsProps> = ({ holdings, selectedSymbol }) => {
    const [news, setNews] = useState<MarketNewsItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const t = useTranslations();

    useEffect(() => {
        const fetchNews = async () => {
            setIsLoading(true);
            const symbols = holdings.map(h => h.symbol);
            if (symbols.length > 0) {
                const fetchedNews = await getMarketNews(symbols);
                setNews(fetchedNews);
            }
            setIsLoading(false);
        };

        fetchNews();
    }, [holdings]);

    const filteredNews = useMemo(() => {
        if (!selectedSymbol) {
            return news;
        }
        return news.filter(item => item.symbol === selectedSymbol);
    }, [news, selectedSymbol]);

    return (
        <div className="bg-gray-800/50 rounded-lg shadow-lg p-6 backdrop-blur-sm border border-gray-700/50">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <NewspaperIcon />
                {t('dashboard.marketNews.title')} {selectedSymbol && <span className="text-sm text-indigo-400 font-normal">- {selectedSymbol}</span>}
            </h3>
            <div className="overflow-y-auto h-80 pr-2">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <ArrowPathIcon className="w-6 h-6 text-gray-400 animate-spin" />
                    </div>
                ) : filteredNews.length === 0 ? (
                    <p className="text-gray-400 text-center mt-8">{t('dashboard.marketNews.noNews')}</p>
                ) : (
                    <ul className="space-y-4">
                        {filteredNews.map((item, index) => (
                            <li key={index} className="border-b border-gray-700/50 pb-3 last:border-b-0">
                                <p className="font-bold text-indigo-400 text-sm">{item.symbol}</p>
                                <h4 className="font-semibold text-white">{item.headline}</h4>
                                <p className="text-sm text-gray-300 mt-1">{item.summary}</p>
                                <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                                    <span>{item.source}</span>
                                    <span>{item.timestamp}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default MarketNews;
