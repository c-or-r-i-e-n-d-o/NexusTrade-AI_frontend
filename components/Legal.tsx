
import React from 'react';
import { useTranslations } from '../lib/i18n';

const AccordionItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-4 px-2"
            >
                <span className="font-semibold text-lg text-white">{title}</span>
                <svg
                    className={`w-6 h-6 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            {isOpen && <div className="p-4 pt-0 text-gray-300">{children}</div>}
        </div>
    );
};

const Legal: React.FC = () => {
  const t = useTranslations();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">{t('legal.title')}</h1>

      <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg relative mb-8" role="alert">
        <strong className="font-bold">{t('legal.disclaimer.title')} </strong>
        <span className="block sm:inline">{t('legal.disclaimer.text')}</span>
      </div>

      <div className="space-y-4">
        <AccordionItem title={t('legal.faq.title')}>
          <p className="font-semibold mb-2">{t('legal.faq.question')}</p>
          <p>
            {t('legal.faq.answer1')}
          </p>
          <p className="mt-2">
            {t('legal.faq.answer2')}
          </p>
        </AccordionItem>

        <AccordionItem title={t('legal.tos.title')}>
          <p>{t('legal.tos.text')}</p>
        </AccordionItem>

        <AccordionItem title={t('legal.privacy.title')}>
          <p className="font-semibold">{t('legal.privacy.lastUpdated')}</p>
          <p className="mt-2">
            {t('legal.privacy.intro')}
          </p>
          <p className="mt-4">
            <strong>{t('legal.privacy.dataCollection.title')}</strong> {t('legal.privacy.dataCollection.text')}
          </p>
          <p className="mt-2">
            <strong>{t('legal.privacy.dataUsage.title')}</strong> {t('legal.privacy.dataUsage.text')}
          </p>
          <p className="mt-2">
            <strong>{t('legal.privacy.dataStorage.title')}</strong> {t('legal.privacy.dataStorage.text')}
          </p>
          <p className="mt-2">
            <strong>{t('legal.privacy.userRights.title')}</strong> {t('legal.privacy.userRights.text')}
          </p>
        </AccordionItem>
      </div>
    </div>
  );
};

export default Legal;
