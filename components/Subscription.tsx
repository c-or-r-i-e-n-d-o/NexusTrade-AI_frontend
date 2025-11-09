
import React, { useState } from 'react';
import { useTranslations } from '../lib/i18n';

const PricingCard: React.FC<{
  plan: string;
  price: number;
  frequency: string;
  features: string[];
  isPopular?: boolean;
  isAnnual?: boolean;
  onSubscribe: () => void;
  subscribeLabel: string;
}> = ({ plan, price, frequency, features, isPopular, isAnnual, onSubscribe, subscribeLabel }) => {
  const t = useTranslations();
  return (
    <div className={`relative border-2 rounded-lg p-8 flex flex-col ${isPopular ? 'border-indigo-500' : 'border-gray-700'}`}>
      {isPopular && (
        <div className="absolute top-0 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {t('subscription.popular')}
        </div>
      )}
      <h3 className="text-2xl font-bold text-white">{plan}</h3>
      <div className="mt-4">
        <span className="text-5xl font-extrabold text-white">${price}</span>
        <span className="text-base font-medium text-gray-400">/{frequency}</span>
      </div>
      {isAnnual && (
          <p className="text-green-400 text-sm mt-1">{t('subscription.save')}</p>
      )}
      <ul className="mt-8 space-y-4 text-gray-300">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <svg className="h-6 w-6 text-green-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <button 
        onClick={onSubscribe}
        className={`mt-auto w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${isPopular ? 'bg-indigo-500 hover:bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}>
        {subscribeLabel}
      </button>
    </div>
  );
};


const Subscription: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [subscribed, setSubscribed] = useState(false);
    const t = useTranslations();

    const handleSubscribe = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setSubscribed(true);
        }, 1500);
    };

    if (subscribed) {
        return (
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-3xl font-bold text-white mb-4">{t('subscription.success.title')}</h1>
                <p className="text-lg text-gray-300">{t('subscription.success.message')}</p>
                <div className="mt-8 text-green-400">
                    <svg className="h-24 w-24 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
            </div>
        )
    }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-white text-center mb-2">{t('subscription.title')}</h1>
      <p className="text-gray-400 text-center mb-10">{t('subscription.subtitle')}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <PricingCard
          plan={t('subscription.monthly.plan')}
          price={5}
          frequency={t('subscription.monthly.frequency')}
          features={t('subscription.features', { returnObjects: true }) as string[]}
          onSubscribe={handleSubscribe}
          subscribeLabel={t('subscription.subscribeButton')}
        />
        <PricingCard
          plan={t('subscription.annual.plan')}
          price={48}
          frequency={t('subscription.annual.frequency')}
          isPopular
          isAnnual
          features={t('subscription.features', { returnObjects: true }) as string[]}
          onSubscribe={handleSubscribe}
          subscribeLabel={t('subscription.subscribeButton')}
        />
      </div>

      <div className="text-center mt-12">
        <p className="text-gray-500">
          {t('subscription.paymentInfo')}
        </p>
      </div>

       {isLoading && (
            <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                <div className="text-center text-white">
                    <svg className="animate-spin h-10 w-10 text-indigo-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="mt-4 text-lg">{t('subscription.loading')}</p>
                </div>
            </div>
       )}
    </div>
  );
};

export default Subscription;
