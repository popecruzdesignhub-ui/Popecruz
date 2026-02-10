import React from 'react';
import { EyeIcon, FileIcon, ChevronIcon } from './Icons';
import MarketWidget from './MarketWidget';
import NewsWidget from './NewsWidget';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onDepositClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onDepositClick }) => {
  const { t } = useLanguage();

  return (
    <div className="relative w-full min-h-[calc(100vh-64px)] flex items-center">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.imgur.com/oswCNVT.jpeg')" }}
      >
        <div className="absolute inset-0 bg-binance-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-binance-black via-binance-black/60 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 py-12 lg:py-20 flex flex-col lg:flex-row gap-12 lg:gap-20">
        
        {/* Left Column: Hero Text & Balance */}
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.15] mb-12">
            {t('hero.title')} <br />
            <span className="text-binance-yellow">{t('hero.subtitle')}</span>
          </h1>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4 text-binance-text-gray font-medium">
              <span>{t('hero.balance')}</span>
              <EyeIcon className="w-4 h-4 cursor-pointer hover:text-white" />
            </div>

            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-5xl font-bold text-white tracking-tight">100.00000000</span>
              <div className="flex items-center gap-1 text-2xl text-white font-medium">
                 PSY <ChevronIcon className="w-5 h-5 mt-1" />
              </div>
              <span className="text-binance-text-gray text-xl ml-2 font-medium">≈ $7,031.90</span>
            </div>

            <div className="text-binance-text-gray text-base font-medium">
              {t('hero.pnl')} <span className="text-white ml-2">$0.00 (0.00%)</span>
            </div>
          </div>

          <div className="flex items-center gap-6 mt-4">
            <button 
              onClick={onDepositClick}
              className="bg-binance-yellow hover:bg-binance-yellow-hover text-black px-8 py-3.5 rounded-lg text-base font-semibold transition-colors w-full sm:w-auto text-center"
            >
              {t('hero.depositNow')}
            </button>
            <button className="text-white hover:text-binance-yellow flex items-center gap-2 font-medium transition-colors">
              <FileIcon className="w-5 h-5" />
              {t('hero.tutorial')}
            </button>
          </div>
        </div>

        {/* Right Column: Widgets */}
        <div className="w-full lg:w-auto flex flex-col items-center lg:items-end">
          <MarketWidget />
          <NewsWidget />
        </div>
      </div>
    </div>
  );
};

export default Hero;