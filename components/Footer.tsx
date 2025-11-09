import React from 'react';
import { useTranslations } from '../lib/i18n';

const Footer: React.FC = () => {
    const t = useTranslations();

    return (
        <footer className="bg-gray-900/50 backdrop-blur-sm border-t border-gray-700/50 p-4 fixed bottom-0 left-0 right-0 z-30">
            <div className="container mx-auto text-center md:text-left">
                <div className="md:max-w-4xl mx-auto md:mx-0">
                    <p className="text-xs text-gray-400 mb-1">
                        {t('footer.disclaimer')}
                    </p>
                    <p className="text-xs text-gray-400">
                        {t('footer.taxDisclaimer')}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;