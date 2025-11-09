
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { getCustomerSupportResponse } from '../services/geminiService';
import { useTranslations } from '../lib/i18n';
import { 
    ChatBubbleLeftRightIcon, 
    XMarkIcon, 
    PaperAirplaneIcon, 
    UserIcon, 
    SparklesIcon,
    QuestionMarkCircleIcon,
    CpuChipIcon
} from './shared/icons/Icons';


const SupportChat: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const t = useTranslations();

    const FAQ_BOT_RESPONSES: { keywords: string[], response: string }[] = [
        { keywords: t('supportChat.faq.price.keywords', { returnObjects: true }) as string[], response: t('supportChat.faq.price.response') },
        { keywords: t('supportChat.faq.cancel.keywords', { returnObjects: true }) as string[], response: t('supportChat.faq.cancel.response') },
        { keywords: t('supportChat.faq.markets.keywords', { returnObjects: true }) as string[], response: t('supportChat.faq.markets.response') },
        { keywords: t('supportChat.faq.support.keywords', { returnObjects: true }) as string[], response: t('supportChat.faq.support.response') }
    ];

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                { id: 'welcome', sender: 'bot', text: t('supportChat.welcome'), avatar: 'system' }
            ]);
        }
    }, [isOpen, messages.length, t]);

     useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isBotTyping]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedInput = inputValue.trim();
        if (!trimmedInput) return;

        const newUserMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: trimmedInput };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsBotTyping(true);

        await generateBotResponse(trimmedInput, [...messages, newUserMessage]);
    };

    const generateBotResponse = async (query: string, history: ChatMessage[]) => {
        const lowerCaseQuery = query.toLowerCase();
        
        const humanKeywords = t('supportChat.humanKeywords', { returnObjects: true}) as string[];
        if (humanKeywords.some(kw => lowerCaseQuery.includes(kw))) {
            addBotMessage(t('supportChat.escalation'), 'system');
            return;
        }

        const faqMatch = FAQ_BOT_RESPONSES.find(item => item.keywords.some(kw => lowerCaseQuery.includes(kw)));
        if (faqMatch) {
            setTimeout(() => {
                addBotMessage(faqMatch.response, 'faq');
            }, 1000); 
            return;
        }

        const aiResponse = await getCustomerSupportResponse(query, history);
        addBotMessage(aiResponse, 'ai');
    };
    
    const addBotMessage = (text: string, avatar: 'faq' | 'ai' | 'system') => {
        const newBotMessage: ChatMessage = { id: Date.now().toString(), sender: 'bot', text, avatar };
        setMessages(prev => [...prev, newBotMessage]);
        setIsBotTyping(false);
    };

    const MessageAvatar: React.FC<{ message: ChatMessage }> = ({ message }) => {
        if (message.sender === 'user') {
            return <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0"><UserIcon className="w-5 h-5 text-gray-300" /></div>;
        }
        
        let avatarIcon;
        let bgColor = 'bg-indigo-500';

        switch(message.avatar) {
            case 'ai':
                avatarIcon = <SparklesIcon className="w-5 h-5 text-white" />;
                bgColor = 'bg-green-500';
                break;
            case 'faq':
                avatarIcon = <QuestionMarkCircleIcon className="w-5 h-5 text-white" />;
                bgColor = 'bg-blue-500';
                break;
            default: // system
                avatarIcon = <CpuChipIcon className="w-5 h-5 text-white" />;
                bgColor = 'bg-indigo-500';
                break;
        }
        
        return <div className={`w-8 h-8 rounded-full ${bgColor} flex items-center justify-center flex-shrink-0`}>{avatarIcon}</div>;
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-110 focus:outline-none z-50"
                aria-label={t('supportChat.ariaLabel')}
            >
                {isOpen ? <XMarkIcon className="w-6 h-6" /> : <ChatBubbleLeftRightIcon className="w-6 h-6" />}
            </button>

            {isOpen && (
                <div className="fixed bottom-24 right-6 w-[calc(100%-3rem)] max-w-sm h-auto max-h-[70vh] bg-gray-800 rounded-lg shadow-2xl flex flex-col z-50 border border-gray-700">
                    <div className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-800 rounded-t-lg">
                        <h3 className="font-bold text-white">{t('supportChat.title')}</h3>
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 p-4 overflow-y-auto">
                        <div className="space-y-4">
                           {messages.map(msg => (
                               <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                                   {msg.sender === 'bot' && <MessageAvatar message={msg} />}
                                    <div className={`px-4 py-2 rounded-lg max-w-xs ${msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                                        <p className="text-sm">{msg.text}</p>
                                    </div>
                                   {msg.sender === 'user' && <MessageAvatar message={msg} />}
                               </div>
                           ))}
                           {isBotTyping && (
                               <div className="flex items-start gap-3">
                                   <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0"><CpuChipIcon className="w-5 h-5 text-gray-300" /></div>
                                   <div className="px-4 py-2 rounded-lg bg-gray-700 text-gray-200">
                                       <div className="flex items-center justify-center space-x-1">
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                       </div>
                                   </div>
                               </div>
                           )}
                           <div ref={messagesEndRef} />
                        </div>
                    </div>

                    <div className="p-4 border-t border-gray-700">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder={t('supportChat.placeholder')}
                                className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                disabled={isBotTyping}
                            />
                            <button type="submit" className="bg-indigo-600 text-white p-2.5 rounded-lg hover:bg-indigo-700 disabled:bg-gray-500" disabled={!inputValue || isBotTyping}>
                                <PaperAirplaneIcon className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default SupportChat;
