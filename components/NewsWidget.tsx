import React, { useEffect, useState } from 'react';
import { fetchMarketInsights } from '../services/geminiService';
import { NewsItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const NewsWidget: React.FC = () => {
  const { language, t } = useLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const data = await fetchMarketInsights(language);
      setNews(data);
      setLoading(false);
    };
    loadNews();
  }, [language]); // Reload when language changes

  return (
    <div className="bg-binance-gray rounded-[20px] p-4 w-full lg:w-[400px] mt-4 flex flex-col h-auto min-h-[200px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-base">{t('news.title')}</h3>
        <a href="#" className="text-xs text-binance-text-gray hover:text-binance-yellow transition-colors">{t('news.viewAll')} &gt;</a>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-binance-gray-hover rounded w-3/4"></div>
            <div className="h-4 bg-binance-gray-hover rounded w-1/2"></div>
            <div className="h-4 bg-binance-gray-hover rounded w-full"></div>
          </div>
        ) : (
          news.slice(0, 3).map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <p className="text-sm text-white group-hover:text-binance-yellow transition-colors line-clamp-2 leading-snug mb-1">
                {item.title}
              </p>
               <p className="text-xs text-binance-text-gray line-clamp-2 opacity-70 mb-1">
                {item.summary}
              </p>
              <span className="text-xs text-binance-text-gray opacity-50 block mt-1">{item.timestamp}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NewsWidget;