
import React from 'react';
import { Holding } from '../../types';
import { useTranslations } from '../../lib/i18n';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedSymbol: string | null;
  onRowClick: (symbol: string) => void;
}

const HoldingsTable: React.FC<HoldingsTableProps> = ({ holdings, selectedSymbol, onRowClick }) => {
  const t = useTranslations();
    
  const calculatePL = (holding: Holding) => {
    return (holding.currentPrice - holding.avgPrice) * holding.quantity;
  };

  const calculatePLPercent = (holding: Holding) => {
    return ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
  };

  return (
    <div className="bg-gray-800/50 rounded-lg shadow-lg p-6 backdrop-blur-sm border border-gray-700/50">
      <h3 className="text-lg font-semibold text-white mb-4">{t('dashboard.holdings.title')}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs text-gray-400 uppercase bg-gray-900/30">
            <tr>
              <th scope="col" className="px-6 py-3">{t('dashboard.holdings.asset')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('dashboard.holdings.quantity')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('dashboard.holdings.avgPrice')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('dashboard.holdings.currentPrice')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('dashboard.holdings.totalValue')}</th>
              <th scope="col" className="px-6 py-3 text-right">{t('dashboard.holdings.pl')}</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((holding) => {
              const pl = calculatePL(holding);
              const plPercent = calculatePLPercent(holding);
              const isPositive = pl >= 0;
              const isSelected = selectedSymbol === holding.symbol;

              return (
                <tr 
                    key={holding.symbol} 
                    className={`border-b border-gray-700/50 cursor-pointer transition-colors duration-200 ${isSelected ? 'bg-indigo-600/20' : 'hover:bg-gray-700/50'}`}
                    onClick={() => onRowClick(isSelected ? null : holding.symbol)}
                >
                  <th scope="row" className="px-6 py-4 font-medium text-white whitespace-nowrap">
                    {holding.symbol} <span className="block text-xs text-gray-400">{holding.name}</span>
                  </th>
                  <td className="px-6 py-4 text-right">{holding.quantity}</td>
                  <td className="px-6 py-4 text-right">${holding.avgPrice.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right">${holding.currentPrice.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-semibold">${(holding.quantity * holding.currentPrice).toFixed(2)}</td>
                  <td className={`px-6 py-4 font-semibold text-right ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}${pl.toFixed(2)}
                    <span className="block text-xs font-normal">({plPercent.toFixed(2)}%)</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HoldingsTable;
