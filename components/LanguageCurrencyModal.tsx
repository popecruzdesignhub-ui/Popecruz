import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { XIcon, SearchIcon } from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

interface LanguageCurrencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mapped to match our dictionary keys where possible
const languages = [
  { code: 'en', name: 'English' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  // Others will fallback to EN but set the code
  { code: 'en-NG', name: 'English (Nigeria)' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'ar', name: 'العربية' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'ru', name: 'Русский' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'vi', name: 'Tiếng Việt' },
];

const currencies = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'AED', symbol: 'د.إ', name: 'United Arab Emirates Dirham' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble' },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
];

const LanguageCurrencyModal: React.FC<LanguageCurrencyModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage } = useLanguage();
  const [activeCurr, setActiveCurr] = useState('USD');
  const [langSearch, setLangSearch] = useState('');
  const [currSearch, setCurrSearch] = useState('');

  if (!isOpen) return null;

  const filteredLanguages = languages.filter(l => 
    l.name.toLowerCase().includes(langSearch.toLowerCase()) || 
    l.code.toLowerCase().includes(langSearch.toLowerCase())
  );

  const filteredCurrencies = currencies.filter(c => 
    c.name.toLowerCase().includes(currSearch.toLowerCase()) || 
    c.code.toLowerCase().includes(currSearch.toLowerCase())
  );

  const handleLanguageSelect = (code: string) => {
    setLanguage(code);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      <div className="relative bg-[#1e2329] rounded-[24px] w-full max-w-[800px] h-[600px] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-2">
           <div className="grid grid-cols-2 w-full gap-8">
              <h2 className="text-[#848e9c] text-lg font-medium">Language</h2>
              <h2 className="text-[#848e9c] text-lg font-medium">Currency</h2>
           </div>
           <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white">
             <XIcon className="w-6 h-6" />
           </button>
        </div>

        {/* Search Bars */}
        <div className="grid grid-cols-2 gap-8 px-6 pb-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5e6673]" />
            <input 
              type="text" 
              placeholder="Search" 
              value={langSearch}
              onChange={(e) => setLangSearch(e.target.value)}
              className="w-full bg-transparent border border-[#2b3139] hover:border-[#FCD535] rounded-lg h-10 pl-10 pr-4 text-white placeholder-[#5e6673] text-sm focus:outline-none focus:border-[#FCD535] transition-colors"
            />
          </div>
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5e6673]" />
            <input 
              type="text" 
              placeholder="Search" 
              value={currSearch}
              onChange={(e) => setCurrSearch(e.target.value)}
              className="w-full bg-transparent border border-[#2b3139] hover:border-[#FCD535] rounded-lg h-10 pl-10 pr-4 text-white placeholder-[#5e6673] text-sm focus:outline-none focus:border-[#FCD535] transition-colors"
            />
          </div>
        </div>

        {/* Lists */}
        <div className="grid grid-cols-2 gap-8 px-6 pb-6 flex-1 overflow-hidden">
          {/* Language List */}
          <div className="overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex flex-col gap-1">
              {filteredLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-[#2b3139] ${
                    language === lang.code ? 'text-[#FCD535]' : 'text-[#EAECEF]'
                  }`}
                >
                  <span>{lang.name}</span>
                  {language === lang.code && <Check className="w-4 h-4 text-[#FCD535]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Currency List */}
          <div className="overflow-y-auto pr-2 custom-scrollbar">
            <div className="flex flex-col gap-1">
              {filteredCurrencies.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => setActiveCurr(curr.code)}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-[#2b3139] ${
                    activeCurr === curr.code ? 'text-[#FCD535]' : 'text-[#EAECEF]'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span>{curr.code}</span>
                    <span className="opacity-70">-{curr.symbol}</span>
                  </div>
                  {activeCurr === curr.code && <Check className="w-4 h-4 text-[#FCD535]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageCurrencyModal;