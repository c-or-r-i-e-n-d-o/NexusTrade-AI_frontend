import React from 'react';
import { Page } from '../types';
import { ChartBarIcon, Cog6ToothIcon, CreditCardIcon, ShieldCheckIcon, CpuChipIcon } from './shared/icons/Icons';
import { useTranslations, useLocale, LANGUAGES } from '../lib/i18n';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const LanguageSelector: React.FC = () => {
    const { locale, setLocale } = useLocale();
    const t = useTranslations();

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLocale(e.target.value as any);
    };

    return (
        <div className="flex items-center">
            <label htmlFor="language-select" className="sr-only">
                {t('footer.language')}
            </label>
            <select
                id="language-select"
                value={locale}
                onChange={handleLanguageChange}
                className="bg-gray-700/50 border border-gray-600 text-white text-xs rounded-md focus:ring-indigo-500 focus:border-indigo-500 block w-auto p-1.5 transition-colors duration-200 hover:border-indigo-500"
            >
                {Object.entries(LANGUAGES).map(([code, name]) => (
                    <option key={code} value={code} className="bg-gray-800 text-white">{name}</option>
                ))}
            </select>
        </div>
    );
};


const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const t = useTranslations();
  
  const navItems: { page: Page; label: string; icon: React.ReactElement }[] = [
    { page: 'dashboard', label: t('header.dashboard'), icon: <ChartBarIcon /> },
    { page: 'settings', label: t('header.settings'), icon: <Cog6ToothIcon /> },
    { page: 'subscription', label: t('header.subscription'), icon: <CreditCardIcon /> },
    { page: 'legal', label: t('header.legal'), icon: <ShieldCheckIcon /> },
  ];

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-700/50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white flex items-center gap-2">
              <CpuChipIcon />
              <span className="text-xl font-bold">NexusTrade AI<sup className="text-xs">&reg;</sup></span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => setCurrentPage(item.page)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    currentPage === item.page
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
            <LanguageSelector />
          </div>
          <div className="md:hidden">
            <LanguageSelector />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;