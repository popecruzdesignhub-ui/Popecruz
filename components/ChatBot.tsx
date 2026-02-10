import React, { useState, useRef, useEffect } from 'react';
import { XIcon, SendIcon, BotIcon, UserIcon } from './Icons';
import { chatWithGemini } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your Psychology Trade AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update initial message when language changes (simple reset)
  useEffect(() => {
    if (language !== 'en') {
        // A real implementation would translate this initial greeting too
        // For now, we keep it simple or could ask Gemini to greet in the new language
    }
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Format history for Gemini SDK
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Pass the current language context to the API
      const response = await chatWithGemini(history, userMessage, language);
      
      if (response) {
        setMessages(prev => [...prev, { role: 'model', text: response }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 w-[360px] h-[500px] bg-[#1e2329] rounded-2xl shadow-2xl border border-[#2b3139] flex flex-col z-[60] animate-in slide-in-from-bottom-10 fade-in duration-200">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#2b3139] bg-[#2b3139] rounded-t-2xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-binance-yellow rounded-full flex items-center justify-center text-black">
            <BotIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-bold text-sm">Psychology Support</h3>
            <span className="flex items-center gap-1 text-[10px] text-[#0ECB81]">
              <span className="w-1.5 h-1.5 bg-[#0ECB81] rounded-full animate-pulse"></span>
              Online
            </span>
          </div>
        </div>
        <button onClick={onClose} className="text-[#848e9c] hover:text-white transition-colors">
          <XIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              msg.role === 'user' ? 'bg-[#474d57]' : 'bg-binance-yellow'
            }`}>
              {msg.role === 'user' ? (
                <UserIcon className="w-4 h-4 text-white" />
              ) : (
                <BotIcon className="w-4 h-4 text-black" />
              )}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-[#474d57] text-white rounded-tr-none' 
                : 'bg-[#2b3139] text-[#EAECEF] rounded-tl-none border border-[#2b3139]'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
             <div className="w-8 h-8 bg-binance-yellow rounded-full flex items-center justify-center">
                <BotIcon className="w-4 h-4 text-black" />
             </div>
             <div className="bg-[#2b3139] rounded-2xl rounded-tl-none px-4 py-3 flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-[#848e9c] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#848e9c] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-[#848e9c] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-[#2b3139]">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask anything..."
            className="w-full bg-[#181a20] text-white rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-binance-yellow border border-[#2b3139]"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-1.5 bg-binance-yellow hover:bg-binance-yellow-hover rounded-full text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <SendIcon className="w-4 h-4" />
          </button>
        </div>
        <div className="text-center mt-2">
           <p className="text-[10px] text-[#848e9c]">AI can make mistakes. Check important info.</p>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;