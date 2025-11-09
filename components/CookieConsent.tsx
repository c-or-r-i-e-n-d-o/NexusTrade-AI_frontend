
import React, { useState, useEffect } from 'react';
import { useTranslations } from '../lib/i18n';

const CookieConsent: React.FC = () => {
    const [visible, setVisible] = useState(false);
    const t = useTranslations();

    useEffect(() => {
        if (!localStorage.getItem('cookie_consent')) {
            setVisible(true);
        }
    }, []);

    const handleConsent = () => {
        localStorage.setItem('cookie_consent', 'true');
        setVisible(false);
    };
    
    const handleDecline = () => {
        localStorage.setItem('cookie_consent', 'false');
        setVisible(false);
    }

    if (!visible) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900/50 backdrop-blur-md p-4 z-50 border-t border-gray-700/50">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-300">
                    {t('cookies.message')} {t('cookies.ageAndTerms')}
                </p>
                <div className="flex items-center gap-4 flex-shrink-0">
                    <button 
                        onClick={handleDecline}
                        className="text-sm text-gray-400 hover:text-white transition-colors">
                        {t('cookies.decline')}
                    </button>
                    <button 
                        onClick={handleConsent}
                        className="bg-indigo-600 text-white px-5 py-2 rounded-md text-sm font-semibold hover:bg-indigo-700 transition-colors">
                        {t('cookies.accept')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;