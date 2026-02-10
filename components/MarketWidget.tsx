import React, { useState, useEffect } from 'react';
import { TabType, MarketItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { fetchLiveMarketData } from '../services/geminiService';
import { Sparkles } from 'lucide-react';

const initialCryptoData: MarketItem[] = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', price: 70318.59, change: -0.16, icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png', volume: '49.40B' },
  { id: '2', symbol: 'ETH', name: 'Ethereum', price: 2115.94, change: 2.07, icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png', volume: '24.79B' },
  { id: '3', symbol: 'BNB', name: 'BNB', price: 639.80, change: 0.30, icon: 'https://cryptologos.cc/logos/bnb-bnb-logo.png', volume: '1.79B' },
  { id: '4', symbol: 'XRP', name: 'XRP', price: 1.45, change: 1.36, icon: 'https://cryptologos.cc/logos/xrp-xrp-logo.png', volume: '3.54B' },
  { id: '5', symbol: 'SOL', name: 'Solana', price: 145.62, change: -0.32, icon: 'https://cryptologos.cc/logos/solana-sol-logo.png', volume: '3.84B' },
];

const psychData: MarketItem[] = [
  { id: 'p1', symbol: 'FOC', name: 'Focus', price: 92.50, change: -1.2, icon: 'https://picsum.photos/40/40?random=1', volume: '1.2M' },
  { id: 'p2', symbol: 'EMO', name: 'Empathy', price: 88.30, change: 4.5, icon: 'https://picsum.photos/40/40?random=2', volume: '850K' },
  { id: 'p3', symbol: 'RES', name: 'Resilience', price: 124.00, change: 0.8, icon: 'https://picsum.photos/40/40?random=3', volume: '2.1M' },
  { id: 'p4', symbol: 'CRE', name: 'Creativity', price: 76.45, change: 12.4, icon: 'https://picsum.photos/40/40?random=4', volume: '500K' },
  { id: 'p5', symbol: 'CAL', name: 'Calm', price: 54.20, change: -0.5, icon: 'https://picsum.photos/40/40?random=5', volume: '3.4M' },
];

const MarketWidget: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>(TabType.POPULAR);
  const [cryptoData, setCryptoData] = useState<MarketItem[]>(initialCryptoData);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const loadLivePrices = async () => {
      setIsUpdating(true);
      try {
        const liveData = await fetchLiveMarketData();
        if (liveData && Array.isArray(liveData)) {
          setCryptoData(prev => prev.map(item => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const match = liveData.find((l: any) => l.symbol === item.symbol);
            if (match) {
              // Parse price string like "$123,456.78" to number
              const priceNum = parseFloat(match.price.replace(/[$,]/g, ''));
              return {
                ...item,
                price: isNaN(priceNum) ? item.price : priceNum,
                change: match.change,
                volume: match.volume
              };
            }
            return item;
          }));
        }
      } catch (e) {
        console.error("Failed to update market widget:", e);
      } finally {
        setIsUpdating(false);
      }
    };

    loadLivePrices();
  }, []);

  const data = activeTab === TabType.POPULAR ? psychData : cryptoData;

  return (
    <div className="bg-binance-gray rounded-[20px] p-4 w-full lg:w-[400px] flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 text-sm font-semibold">
          <button 
            onClick={() => setActiveTab(TabType.POPULAR)}
            className={`${activeTab === TabType.POPULAR ? 'text-white' : 'text-binance-text-gray hover:text-white'}`}
          >
            {t('markets.popular')}
            {activeTab === TabType.POPULAR && <div className="h-[3px] bg-binance-yellow w-4 mt-1 rounded-full mx-auto"></div>}
          </button>
          <button 
            onClick={() => setActiveTab(TabType.NEW_LISTING)}
            className={`${activeTab === TabType.NEW_LISTING ? 'text-white' : 'text-binance-text-gray hover:text-white'} relative`}
          >
            {t('markets.newList')}
            {activeTab === TabType.NEW_LISTING && <div className="h-[3px] bg-binance-yellow w-4 mt-1 rounded-full mx-auto"></div>}
            {isUpdating && activeTab === TabType.NEW_LISTING && (
              <span className="absolute -top-1 -right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-binance-yellow opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-binance-yellow"></span>
              </span>
            )}
          </button>
        </div>
        <a href="#" className="text-xs text-binance-text-gray hover:text-binance-yellow transition-colors">View All 350+ Traits &gt;</a>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {data.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-3 hover:bg-binance-gray-hover rounded-lg px-2 cursor-pointer transition-colors group">
            <div className="flex items-center gap-3">
              <img src={item.icon} alt={item.name} className="w-6 h-6 rounded-full" />
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="text-white font-medium text-sm">{item.symbol}</span>
                  <span className="text-binance-text-gray text-xs">{item.name}</span>
                </div>
                {item.volume && (
                  <span className="text-[#848e9c] text-[10px]">Vol: {item.volume}</span>
                )}
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-white text-sm font-medium group-hover:text-white transition-colors">
                ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className={`text-xs ${item.change >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketWidget;