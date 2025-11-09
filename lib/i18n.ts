import React, { createContext, useContext, useState, useMemo } from 'react';
import { LanguageCode } from '../types';
import { get } from 'lodash-es';

export const LANGUAGES: Record<LanguageCode, string> = {
    en: 'English',
    es: 'Español',
    fr: 'Français',
    pt: 'Português',
    it: 'Italiano',
    de: 'Deutsch',
    nl: 'Nederlands',
    ar: 'العربية',
    zh: '中文',
    ja: '日本語',
    hi: 'हिन्दी',
};

const translations = {
    en: {
        common: { na: 'N/A' },
        tradeAction: { BUY: 'BUY', SELL: 'SELL', HOLD: 'HOLD' },
        header: {
            dashboard: 'Dashboard',
            settings: 'Settings',
            subscription: 'Subscription',
            legal: 'Legal & FAQ',
        },
        dashboard: {
            title: 'Dashboard',
            activateBot: 'Activate Bot',
            deactivateBot: 'Deactivate Bot',
            portfolioPerformance: 'Portfolio Performance',
            informationalDisclaimer: {
                title: 'Please Note:',
                text: 'NexusTrade AI® Bot (PoC) is a demo that exclusively offers AI-driven information from top international financial sources. The investor is responsible for making their final decisions on professional trading platforms.',
            },
            metrics: {
                portfolioValue: 'Portfolio Value',
                change24h: '24h Change',
                totalPL: 'Total P/L',
                botStatus: 'Bot Status',
                active: 'Active',
                inactive: 'Inactive',
                monthlyPL: 'Monthly P/L',
                estCommissions: 'Est. Commissions (5%)',
            },
            holdings: {
                title: 'Portfolio Holdings',
                asset: 'Asset',
                quantity: 'Quantity',
                avgPrice: 'Avg. Price',
                currentPrice: 'Current Price',
                totalValue: 'Total Value',
                pl: 'P/L',
            },
            aiAnalysis: {
                title: 'AI Analysis',
                errorTitle: 'Analysis Failed',
                errorMessage: 'Failed to get analysis from AI.',
                activateBot: 'Activate the bot to receive the latest AI analysis.',
                recommendationFor: 'Recommendation for',
                confidence: 'Confidence',
                stopLoss: 'Stop-Loss',
                targetPrice: 'Target Price',
            },
            tradeHistory: {
                title: 'Recent Trades',
                noTrades: 'No trades yet.',
            },
            marketNews: {
                title: 'Market News',
                noNews: 'No news available.',
            },
        },
        settings: {
            title: 'Settings',
            profile: {
                title: 'Investor Profile',
                description: 'Select the risk profile that best matches your investment strategy. The AI bot will adjust its trading decisions accordingly.',
            },
            api: {
                title: 'API Configuration',
                description: 'The application uses the Gemini API for its market analysis. The API key is securely managed on the backend and is not required here.',
                status: 'Status',
                connected: 'Connected',
            },
        },
        investorProfiles: {
            Conservative: {
                title: 'Conservative',
                description: 'Prioritizes capital preservation with lower risk tolerance. Focuses on stable, blue-chip assets.',
            },
            Moderate: {
                title: 'Moderate',
                description: 'Seeks a balance between growth and risk. A diversified portfolio of equities and stable assets.',
            },
            Aggressive: {
                title: 'Aggressive',
                description: 'Aims for maximum returns, accepting higher risk. Focuses on growth stocks and volatile assets like crypto.',
            },
        },
        subscription: {
            title: 'Pricing Plans',
            subtitle: "Choose the plan that's right for you. Cancel anytime.",
            popular: 'POPULAR',
            save: 'Save 20%',
            subscribeButton: 'Subscribe',
            monthly: { plan: 'Monthly', frequency: 'mo' },
            annual: { plan: 'Annual', frequency: 'yr' },
            features: [
                'Full AI Trading Bot Access',
                'All Supported Indices',
                'All Investor Profiles',
                'Standard Support',
            ],
            paymentInfo: 'Payments are securely processed by Stripe. Commissions on profits are calculated at 5% on a monthly basis and billed separately.',
            loading: 'Redirecting to Stripe Checkout...',
            success: {
                title: 'Thank You for Subscribing!',
                message: 'Your NexusTrade AI® Bot is now fully activated. Happy trading!',
            }
        },
        legal: {
            title: 'Legal & FAQ',
            disclaimer: {
                title: 'Important Disclaimer:',
                text: 'This application is a simulation for demonstration purposes only. It does not perform real financial trades, connect to any brokerage accounts, or provide financial advice. All data and analysis are illustrative. Do not base any real-world financial decisions on this application.',
            },
            faq: {
                title: 'FAQ: Financial Regulations',
                question: '"Would this bot be subject to financial regulations, given that restrictive territories like Europe and the USA are excluded?"',
                answer1: 'Yes, almost certainly. Financial regulations extend far beyond the EU (via MiFID II/MiCA) and the USA (via SEC/CFTC). Many countries in Asia (e.g., Singapore\'s MAS, Japan\'s FSA), South America, and other regions have their own robust regulatory frameworks for financial services, investment advice, and digital assets.',
                answer2: 'Operating a service that performs automated trading, even without leverage, would likely classify it as a form of asset management or a Robo-advisor, which is a regulated activity in most jurisdictions. You would need to seek specific legal counsel for each country of operation to ensure compliance with local laws regarding licensing, client onboarding (KYC/AML), data protection, and marketing. Excluding the US and EU simplifies the regulatory landscape but does not eliminate it.',
            },
            tos: {
                title: 'Terms of Service',
                text: 'By using NexusTrade AI®, you agree that you understand this is a non-commercial, simulated application. The creators and operators of this software are not liable for any decisions, financial or otherwise, made based on its simulated output. All intellectual property, including the "NexusTrade AI®" name and its AI-driven analysis logic, is proprietary. You may not reproduce, distribute, or create derivative works from this application without explicit permission.',
            },
            privacy: {
                title: 'Privacy Policy',
                lastUpdated: 'Last Updated: [Current Date]',
                intro: 'This policy outlines our data practices for all jurisdictions EXCLUDING the European Union, its member states, and the United States of America.',
                dataCollection: { title: '1. Data Collection:', text: 'We collect user-provided information such as your chosen investor profile and subscription details. We also collect anonymized usage data to improve our service.' },
                dataUsage: { title: '2. Data Usage:', text: 'Your data is used to personalize the bot\'s trading strategy and manage your subscription. Anonymized data helps us understand feature usage and performance. We do not sell your personal data to third parties.' },
                dataStorage: { title: '3. Data Storage:', text: 'Data is stored on secure servers with industry-standard encryption.' },
                userRights: { title: '4. User Rights:', text: 'You may request access to or deletion of your personal data by contacting our support team, subject to local legal requirements.' },
            }
        },
        supportChat: {
            title: 'NexusTrade Support',
            welcome: 'Hello! I am the NexusTrade AI® assistant. How can I help you today?',
            placeholder: 'Ask a question...',
            ariaLabel: 'Open support chat',
            escalation: 'I understand. I am connecting you to a human support agent. They will reach out to you via email within 24 hours.',
            humanKeywords: ['human', 'agent', 'person', 'talk to someone'],
            faq: {
                price: { keywords: ['price', 'pricing', 'cost', 'plan', 'subscription'], response: 'We offer a monthly plan for $5 and an annual plan for $48 (which saves you 20%). Both plans give you full access to the AI bot.' },
                cancel: { keywords: ['cancel', 'unsubscribe'], response: 'You can cancel your subscription at any time from the Subscription page. No questions asked.' },
                markets: { keywords: ['indices', 'markets', 'crypto', 'stocks'], response: 'The bot analyzes the S&P 500, Nikkei, major Asian indices, and major cryptocurrencies like Bitcoin and Ethereum.' },
                support: { keywords: ['support', 'help', 'contact'], response: 'You\'re talking to the support bot now! If I can\'t help, type "talk to an agent" to be connected with a human.' },
            }
        },
        cookies: {
            message: 'We use cookies to enhance your experience. This is a demo app and does not track personal data.',
            ageAndTerms: 'By using this app, you acknowledge and agree that you are over 18 years of age and accept all terms and conditions of use.',
            decline: 'Decline',
            accept: 'Accept',
        },
        footer: {
            disclaimer: 'NexusTrade AI® (PoC) does not collect, nor does it intend to collect, any personal data except for what is strictly necessary for the normal operation of the application.',
            taxDisclaimer: 'The user is solely responsible for complying with their country\'s tax laws and exempts NexusTrade AI® bot from any liability or conflict arising from capital gains and losses derived from the use of this digital tool.',
            language: 'Language',
        }
    },
    es: {
        common: { na: 'N/D' },
        tradeAction: { BUY: 'COMPRAR', SELL: 'VENDER', HOLD: 'MANTENER' },
        header: {
            dashboard: 'Panel',
            settings: 'Ajustes',
            subscription: 'Suscripción',
            legal: 'Legal y FAQ',
        },
        dashboard: {
            title: 'Panel de Control',
            activateBot: 'Activar Bot',
            deactivateBot: 'Desactivar Bot',
            portfolioPerformance: 'Rendimiento del Portfolio',
            informationalDisclaimer: {
                title: 'Nota Informativa:',
                text: 'NexusTrade AI® Bot (PoC) es una demo que ofrece únicamente información mediante IA procedente de las mejores fuentes de información financiera internacional que el inversor luego decidirá en las plataformas profesionales.',
            },
            metrics: {
                portfolioValue: 'Valor del Portfolio',
                change24h: 'Cambio 24h',
                totalPL: 'G/P Total',
                botStatus: 'Estado del Bot',
                active: 'Activo',
                inactive: 'Inactivo',
                monthlyPL: 'G/P Mensual',
                estCommissions: 'Comisiones Est. (5%)',
            },
            holdings: {
                title: 'Activos en Cartera',
                asset: 'Activo',
                quantity: 'Cantidad',
                avgPrice: 'Precio Medio',
                currentPrice: 'Precio Actual',
                totalValue: 'Valor Total',
                pl: 'G/P',
            },
            aiAnalysis: {
                title: 'Análisis IA',
                errorTitle: 'Análisis Fallido',
                errorMessage: 'Fallo al obtener el análisis de la IA.',
                activateBot: 'Activa el bot para recibir el último análisis de la IA.',
                recommendationFor: 'Recomendación para',
                confidence: 'Confianza',
                stopLoss: 'Stop-Loss',
                targetPrice: 'Precio Objetivo',
            },
            tradeHistory: {
                title: 'Operaciones Recientes',
                noTrades: 'Aún no hay operaciones.',
            },
            marketNews: {
                title: 'Noticias del Mercado',
                noNews: 'No hay noticias disponibles.',
            },
        },
        settings: {
            title: 'Ajustes',
            profile: {
                title: 'Perfil de Inversor',
                description: 'Selecciona el perfil de riesgo que mejor se adapte a tu estrategia de inversión. El bot de IA ajustará sus decisiones de trading en consecuencia.',
            },
            api: {
                title: 'Configuración de API',
                description: 'La aplicación utiliza la API de Gemini para su análisis de mercado. La clave de API se gestiona de forma segura en el backend y no se requiere aquí.',
                status: 'Estado',
                connected: 'Conectado',
            },
        },
        investorProfiles: {
            Conservative: {
                title: 'Conservador',
                description: 'Prioriza la preservación del capital con menor tolerancia al riesgo. Se centra en activos estables y de primera línea.',
            },
            Moderate: {
                title: 'Moderado',
                description: 'Busca un equilibrio entre crecimiento y riesgo. Una cartera diversificada de acciones y activos estables.',
            },
            Aggressive: {
                title: 'Agresivo',
                description: 'Busca los máximos rendimientos, aceptando un mayor riesgo. Se centra en acciones de crecimiento y activos volátiles como las criptomonedas.',
            },
        },
        subscription: {
            title: 'Planes de Precios',
            subtitle: 'Elige el plan adecuado para ti. Cancela en cualquier momento.',
            popular: 'POPULAR',
            save: 'Ahorra 20%',
            subscribeButton: 'Suscribirse',
            monthly: { plan: 'Mensual', frequency: 'mes' },
            annual: { plan: 'Anual', frequency: 'año' },
            features: [
                'Acceso completo al Bot de Trading IA',
                'Todos los índices soportados',
                'Todos los perfiles de inversor',
                'Soporte estándar',
            ],
            paymentInfo: 'Los pagos son procesados de forma segura por Stripe. Las comisiones sobre los beneficios se calculan al 5% mensualmente y se facturan por separado.',
            loading: 'Redirigiendo a la pasarela de Stripe...',
            success: {
                title: '¡Gracias por suscribirte!',
                message: 'Tu Bot NexusTrade AI® está ahora completamente activado. ¡Feliz trading!',
            }
        },
        legal: {
            title: 'Legal y FAQ',
            disclaimer: {
                title: 'Aviso Importante:',
                text: 'Esta aplicación es una simulación solo para fines de demostración. No realiza operaciones financieras reales, no se conecta a ninguna cuenta de corretaje ni proporciona asesoramiento financiero. Todos los datos y análisis son ilustrativos. No base ninguna decisión financiera del mundo real en esta aplicación.',
            },
            faq: {
                title: 'FAQ: Regulaciones Financieras',
                question: '"¿Estaría este bot sujeto a regulaciones financieras, dado que se excluyen territorios restrictivos como Europa y EE. UU.?"',
                answer1: 'Sí, casi con toda seguridad. Las regulaciones financieras se extienden mucho más allá de la UE (a través de MiFID II/MiCA) y EE. UU. (a través de SEC/CFTC). Muchos países de Asia (p. ej., MAS de Singapur, FSA de Japón), América del Sur y otras regiones tienen sus propios marcos regulatorios sólidos para servicios financieros, asesoramiento de inversiones y activos digitales.',
                answer2: 'Operar un servicio que realiza trading automatizado, incluso sin apalancamiento, probablemente lo clasificaría como una forma de gestión de activos o un Robo-advisor, que es una actividad regulada en la mayoría de las jurisdicciones. Necesitaría buscar asesoramiento legal específico para cada país de operación para garantizar el cumplimiento de las leyes locales sobre licencias, incorporación de clientes (KYC/AML), protección de datos y marketing. Excluir a EE. UU. y la UE simplifica el panorama regulatorio, pero no lo elimina.',
            },
            tos: {
                title: 'Términos de Servicio',
                text: 'Al usar NexusTrade AI®, usted acepta que entiende que esta es una aplicación simulada y no comercial. Los creadores y operadores de este software no son responsables de ninguna decisión, financiera o de otro tipo, basada en su resultado simulado. Toda la propiedad intelectual, incluido el nombre "NexusTrade AI®" y su lógica de análisis impulsada por IA, es propietaria. No puede reproducir, distribuir o crear trabajos derivados de esta aplicación sin un permiso explícito.',
            },
            privacy: {
                title: 'Política de Privacidad',
                lastUpdated: 'Última actualización: [Fecha Actual]',
                intro: 'Esta política describe nuestras prácticas de datos para todas las jurisdicciones EXCLUYENDO la Unión Europea, sus estados miembros y los Estados Unidos de América.',
                dataCollection: { title: '1. Recopilación de Datos:', text: 'Recopilamos información proporcionada por el usuario, como su perfil de inversor elegido y los detalles de la suscripción. También recopilamos datos de uso anónimos para mejorar nuestro servicio.' },
                dataUsage: { title: '2. Uso de Datos:', text: 'Sus datos se utilizan para personalizar la estrategia de trading del bot y gestionar su suscripción. Los datos anónimos nos ayudan a comprender el uso y el rendimiento de las funciones. No vendemos sus datos personales a terceros.' },
                dataStorage: { title: '3. Almacenamiento de Datos:', text: 'Los datos se almacenan en servidores seguros con cifrado estándar de la industria.' },
                userRights: { title: '4. Derechos del Usuario:', text: 'Puede solicitar acceso o la eliminación de sus datos personales contactando a nuestro equipo de soporte, sujeto a los requisitos legales locales.' },
            }
        },
        supportChat: {
            title: 'Soporte NexusTrade',
            welcome: '¡Hola! Soy el asistente de NexusTrade AI®. ¿Cómo puedo ayudarte hoy?',
            placeholder: 'Haz una pregunta...',
            ariaLabel: 'Abrir chat de soporte',
            escalation: 'Entiendo. Te estoy conectando con un agente de soporte humano. Se pondrán en contacto contigo por correo electrónico en 24 horas.',
            humanKeywords: ['humano', 'agente', 'persona', 'hablar con alguien'],
            faq: {
                price: { keywords: ['precio', 'coste', 'plan', 'suscripción'], response: 'Ofrecemos un plan mensual por $5 y un plan anual por $48 (con un ahorro del 20%). Ambos planes te dan acceso completo al bot de IA.' },
                cancel: { keywords: ['cancelar', 'darse de baja'], response: 'Puedes cancelar tu suscripción en cualquier momento desde la página de Suscripción. Sin preguntas.' },
                markets: { keywords: ['índices', 'mercados', 'crypto', 'acciones'], response: 'El bot analiza el S&P 500, Nikkei, los principales índices asiáticos y las principales criptomonedas como Bitcoin y Ethereum.' },
                support: { keywords: ['soporte', 'ayuda', 'contacto'], response: '¡Estás hablando con el bot de soporte ahora! Si no puedo ayudarte, escribe "hablar con un agente" para conectarte con un humano.' },
            }
        },
        cookies: {
            message: 'Usamos cookies para mejorar tu experiencia. Esta es una app de demostración y no rastrea datos personales.',
            ageAndTerms: 'El usuario se responsabiliza y acepta que es mayor de 18 años de edad. Cuando el usuario decide entrar a la app representa que acepta todos los términos y condiciones de uso.',
            decline: 'Rechazar',
            accept: 'Aceptar',
        },
        footer: {
            disclaimer: 'NexusTrade AI® (PoC) no recopila ni tiene la intención de recopilar ningún dato personal excepto los estrictamente necesarios para el normal funcionamiento de la aplicación.',
            taxDisclaimer: 'El usuario es el único responsable de cumplir o no cumplir con las leyes de su país referentes a impuestos y exonera a NexusTrade AI® bot por las obligaciones y conflictos que pueda incurrir sobre ganancias y pérdidas patrimoniales derivados del uso de esta herramienta digital.',
            language: 'Idioma',
        }
    },
    // Placeholders for other languages
    fr: { header: { dashboard: 'Tableau de bord' } },
    pt: { header: { dashboard: 'Painel' } },
    it: { header: { dashboard: 'Cruscotto' } },
    de: { header: { dashboard: 'Dashboard' } },
    nl: { header: { dashboard: 'Dashboard' } },
    ar: { header: { dashboard: 'لوحة القيادة' } },
    zh: { header: { dashboard: '仪表板' } },
    ja: { header: { dashboard: 'ダッシュボード' } },
    hi: { header: { dashboard: 'डैशबोर्ड' } },
};

type LocaleContextType = {
    locale: LanguageCode;
    setLocale: (locale: LanguageCode) => void;
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [locale, setLocale] = useState<LanguageCode>('en');

    const contextValue = useMemo(() => ({ locale, setLocale }), [locale]);

    // FIX: Using React.createElement instead of JSX as this is a .ts file,
    // which prevents the TypeScript compiler from misinterpreting JSX syntax
    // as operators and causing parsing errors.
    return React.createElement(LocaleContext.Provider, { value: contextValue }, children);
};

export const useLocale = () => {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error('useLocale must be used within a LocaleProvider');
    }
    return context;
};

export const useTranslations = () => {
    const { locale } = useLocale();

    // The 't' function retrieves a translation string
    const t = (key: string, options?: { returnObjects: boolean }): any => {
        // Fallback to English if a translation is missing
        const translation = get(translations[locale], key) || get(translations.en, key);
        
        if (typeof translation === 'undefined') {
            console.warn(`Translation key "${key}" not found in locale "${locale}" or fallback "en".`);
            return key; // Return the key itself as a fallback
        }

        if (options?.returnObjects) {
            return translation;
        }

        if (typeof translation === 'string') {
            return translation;
        }
        
        // If it's not a string, it might be an object/array, but the caller didn't ask for it.
        // This is a sign of a potential issue with the key or the translations file.
        console.warn(`Translation for key "${key}" in locale "${locale}" is not a string.`);
        return key;
    };

    return t;
};