import React, { useState, useEffect } from 'react';
import { Star, Sparkles } from 'lucide-react';
import { ChevronIcon, SearchIcon } from './Icons';
import { fetchLiveMarketData } from '../services/geminiService';

const MarketHighlightCard = ({ 
  title, 
  items 
}: { 
  title: string; 
  items: { 
    symbol: string; 
    price: string; 
    change: number; 
    icon?: string 
  }[] 
}) => (
  <div className="bg-[#1e2329] p-4 rounded-xl flex flex-col h-full">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[#EAECEF] text-base font-medium">{title}</h3>
      <a href="#" className="text-[#848e9c] text-xs hover:text-[#FCD535] flex items-center gap-1">
        More <ChevronIcon className="w-3 h-3 -rotate-90" />
      </a>
    </div>
    <div className="flex flex-col gap-4">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center justify-between group cursor-pointer">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#2b3139] rounded-full flex items-center justify-center text-[10px] font-bold text-[#848e9c]">
              {item.symbol[0]}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#EAECEF] font-medium text-sm group-hover:text-[#FCD535] transition-colors">{item.symbol}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[#EAECEF] text-sm font-medium">{item.price}</div>
            <div className={`text-xs ${item.change >= 0 ? 'text-[#0ECB81]' : 'text-[#F6465D]'}`}>
              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MarketTableRow: React.FC<{ 
  coin: {
    symbol: string;
    name: string;
    price: string;
    change: number;
    volume: string;
    marketCap: string;
    icon?: string;
  }
}> = ({ coin }) => (
  <tr className="hover:bg-[#2b3139]/50 transition-colors cursor-pointer border-b border-[#2b3139] last:border-0">
    <td className="py-4 pl-4 text-left w-10">
      <Star className="w-4 h-4 text-[#848e9c] hover:text-[#FCD535]" />
    </td>
    <td className="py-4 text-left">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold text-white">
          {coin.symbol[0]}
        </div>
        <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-2">
          <span className="text-[#EAECEF] font-semibold text-base">{coin.symbol}</span>
          <span className="text-[#848e9c] text-sm">{coin.name}</span>
        </div>
      </div>
    </td>
    <td className="py-4 text-right text-[#EAECEF] font-medium">{coin.price}</td>
    <td className={`py-4 text-right font-medium ${coin.change >= 0 ? 'text-[#0ECB81]' : 'text-[#F6465D]'}`}>
      {coin.change >= 0 ? '+' : ''}{coin.change.toFixed(2)}%
    </td>
    <td className="py-4 text-right text-[#EAECEF] hidden md:table-cell">{coin.marketCap}</td>
    <td className="py-4 text-right text-[#EAECEF] hidden lg:table-cell">{coin.volume}</td>
    <td className="py-4 text-right pr-4">
      <button className="text-[#FCD535] hover:text-[#F0B90B] text-sm font-medium">Detail</button>
    </td>
  </tr>
);

const MarketsPage: React.FC = () => {
  const [highlights, setHighlights] = useState({
    hot: [
      { symbol: 'BNB', price: '$636.76', change: -0.70 },
      { symbol: 'BTC', price: '$69.82K', change: -1.30 },
      { symbol: 'ETH', price: '$2.09K', change: 0.72 },
    ],
    new: [
      { symbol: 'ZAMA', price: '$0.02762', change: -1.32 },
      { symbol: 'SENT', price: '$0.0268', change: -4.08 },
      { symbol: 'RLUSD', price: '$1.00', change: -0.01 },
    ],
    gainer: [
      { symbol: 'NKN', price: '$0.0087', change: 67.31 },
      { symbol: 'ZKP', price: '$0.1065', change: 34.98 },
      { symbol: 'CHESS', price: '$0.00904', change: 24.01 },
    ],
    volume: [
      { symbol: 'BTC', price: '$69.82K', change: -1.30 },
      { symbol: 'ETH', price: '$2.09K', change: 0.72 },
      { symbol: 'SOL', price: '$86.30', change: -0.68 },
    ],
  });

  const [marketData, setMarketData] = useState([
    { symbol: 'BTC', name: 'Bitcoin', price: '$69,823.67', change: -1.30, volume: '$49.40B', marketCap: '$1.39T' },
    { symbol: 'ETH', name: 'Ethereum', price: '$2,097.85', change: 0.72, volume: '$24.79B', marketCap: '$253.28B' },
    { symbol: 'USDT', name: 'TetherUS', price: '$1.00', change: -0.01, volume: '$94.33B', marketCap: '$184.41B' },
    { symbol: 'XRP', name: 'XRP', price: '$1.45', change: 0.33, volume: '$3.54B', marketCap: '$87.87B' },
    { symbol: 'BNB', name: 'BNB', price: '$636.76', change: -0.70, volume: '$1.79B', marketCap: '$86.69B' },
    { symbol: 'USDC', name: 'USDC', price: '$1.00', change: 0.00, volume: '$14.67B', marketCap: '$73.07B' },
    { symbol: 'SOL', name: 'Solana', price: '$86.30', change: -0.68, volume: '$3.84B', marketCap: '$48.94B' },
    { symbol: 'TRX', name: 'TRON', price: '$0.2797', change: 0.47, volume: '$607.59M', marketCap: '$26.50B' },
    { symbol: 'DOGE', name: 'Dogecoin', price: '$0.09581', change: -0.77, volume: '$874.67M', marketCap: '$16.14B' },
    { symbol: 'BCH', name: 'Bitcoin Cash', price: '$525.60', change: -0.19, volume: '$456.75M', marketCap: '$10.52B' },
    { symbol: 'ADA', name: 'Cardano', price: '$0.268', change: -1.36, volume: '$554.26M', marketCap: '$9.67B' },
    { symbol: 'WBTC', name: 'Wrapped Bitcoin', price: '$69,691.44', change: -1.21, volume: '$307.51M', marketCap: '$8.47B' },
    { symbol: 'XLM', name: 'Stellar Lumens', price: '$0.1595', change: -1.54, volume: '$107.36M', marketCap: '$7.96B' },
    { symbol: 'WBETH', name: 'Wrapped Beacon ETH', price: '$2,286.90', change: 0.78, volume: '$5.99M', marketCap: '$7.69B' },
    { symbol: 'USDE', name: 'USD Ethena', price: '$0.9993', change: 0.01, volume: '$59.65M', marketCap: '$6.43B' },
    { symbol: 'LINK', name: 'ChainLink', price: '$8.77', change: -0.34, volume: '$615.52M', marketCap: '$6.20B' },
    { symbol: 'USD1', name: 'World Liberty Financial USD', price: '$1.00', change: -0.03, volume: '$1.55B', marketCap: '$5.36B' },
    { symbol: 'DAI', name: 'Dai', price: '$1.00', change: -1.55, volume: '$115.08M', marketCap: '$5.36B' },
    { symbol: 'HBAR', name: 'Hedera Hashgraph', price: '$0.09264', change: 1.35, volume: '$118.90M', marketCap: '$4.63B' },
    { symbol: 'LTC', name: 'Litecoin', price: '$54.13', change: -0.79, volume: '$340.03M', marketCap: '$4.15B' },
    { symbol: 'ZEC', name: 'Zcash', price: '$237.57', change: -1.53, volume: '$329.30M', marketCap: '$3.92B' },
    { symbol: 'AVAX', name: 'Avalanche', price: '$8.99', change: -1.43, volume: '$234.77M', marketCap: '$3.88B' },
    { symbol: 'SUI', name: 'Sui', price: '$0.9616', change: -1.63, volume: '$624.52M', marketCap: '$3.69B' },
    { symbol: 'SHIB', name: 'SHIBA INU', price: '$0.00000608', change: -0.98, volume: '$120.14M', marketCap: '$3.58B' },
    { symbol: 'TON', name: 'Toncoin', price: '$1.36', change: -2.64, volume: '$94.91M', marketCap: '$3.33B' },
    { symbol: 'UNI', name: 'Uniswap', price: '$3.44', change: -1.15, volume: '$185.02M', marketCap: '$3.08B' },
    { symbol: 'WLFI', name: 'World Liberty Financial', price: '$0.1103', change: 0.09, volume: '$187.10M', marketCap: '$2.96B' },
    { symbol: 'PAXG', name: 'PAX Gold', price: '$5,035.00', change: 0.21, volume: '$365.97M', marketCap: '$2.31B' },
    { symbol: 'DOT', name: 'Polkadot', price: '$1.31', change: -2.09, volume: '$108.99M', marketCap: '$2.17B' },
    { symbol: 'BFUSD', name: 'BFUSD', price: '$0.9999', change: 0.00, volume: '$4.44M', marketCap: '$1.88B' },
  ]);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const loadLiveData = async () => {
      setIsUpdating(true);
      const liveData = await fetchLiveMarketData();
      
      if (liveData && Array.isArray(liveData)) {
        // Update main table
        setMarketData(prev => prev.map(coin => {
          const liveCoin = liveData.find((l: any) => l.symbol === coin.symbol);
          if (liveCoin) {
            return {
              ...coin,
              price: liveCoin.price,
              change: liveCoin.change,
              volume: liveCoin.volume,
              marketCap: liveCoin.marketCap
            };
          }
          return coin;
        }));

        // Update Highlights where possible (Hot, Volume)
        const updateHighlight = (items: any[]) => items.map(item => {
           const liveCoin = liveData.find((l: any) => l.symbol === item.symbol);
           if (liveCoin) {
             return { ...item, price: liveCoin.price, change: liveCoin.change };
           }
           return item;
        });

        setHighlights(prev => ({
          ...prev,
          hot: updateHighlight(prev.hot),
          volume: updateHighlight(prev.volume)
        }));
      }
      setIsUpdating(false);
    };

    loadLiveData();
    // Optional: Refresh every 60s
    // const interval = setInterval(loadLiveData, 60000);
    // return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto px-6 py-8 min-h-screen">
      {/* Page Header */}
      <div className="flex items-center gap-4 mb-8">
         <h1 className="text-3xl font-bold text-white">Markets Overview</h1>
         {isUpdating && (
           <span className="flex items-center gap-1 text-xs text-binance-yellow animate-pulse bg-binance-yellow/10 px-2 py-1 rounded">
             <Sparkles className="w-3 h-3" /> Updating live prices via Gemini...
           </span>
         )}
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <MarketHighlightCard title="Hot" items={highlights.hot} />
        <MarketHighlightCard title="New" items={highlights.new} />
        <MarketHighlightCard title="Top Gainer" items={highlights.gainer} />
        <MarketHighlightCard title="Top Volume" items={highlights.volume} />
      </div>

      {/* Main Market List */}
      <div>
         <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white mb-2">Top Tokens by Market Capitalization</h2>
            <p className="text-[#848e9c] text-sm max-w-4xl">
              Get a comprehensive snapshot of all cryptocurrencies available on Psychology Trade. This page displays the latest prices, 24-hour trading volume, price changes, and market capitalizations for all cryptocurrencies on Psychology Trade. Users can quickly access key information about these digital assets and access the trade page from here.
            </p>
         </div>

         {/* Filters Bar */}
         <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
               {['All', '1h', '24h', '7d', 'Market Cap', 'Volume'].map((filter, i) => (
                 <button 
                  key={filter}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap ${i === 2 ? 'bg-[#2b3139] text-white' : 'text-[#848e9c] hover:text-white'}`}
                 >
                   {filter}
                 </button>
               ))}
            </div>
            
            <div className="relative w-full md:w-auto">
               <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5e6673]" />
               <input 
                 type="text" 
                 placeholder="Search Coin Name" 
                 className="bg-transparent border border-[#2b3139] hover:border-[#FCD535] rounded-lg h-9 pl-9 pr-4 text-white text-sm w-full md:w-64 focus:outline-none focus:border-[#FCD535] transition-colors"
               />
            </div>
         </div>

         {/* Table */}
         <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#2b3139]">
                  <th className="py-3 pl-4 text-left w-10"></th>
                  <th className="py-3 text-left text-[#848e9c] font-medium text-xs uppercase">Name</th>
                  <th className="py-3 text-right text-[#848e9c] font-medium text-xs uppercase">Price</th>
                  <th className="py-3 text-right text-[#848e9c] font-medium text-xs uppercase">24h Change</th>
                  <th className="py-3 text-right text-[#848e9c] font-medium text-xs uppercase hidden md:table-cell">Market Cap</th>
                  <th className="py-3 text-right text-[#848e9c] font-medium text-xs uppercase hidden lg:table-cell">24h Volume</th>
                  <th className="py-3 text-right text-[#848e9c] font-medium text-xs uppercase pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {marketData.map((coin, index) => (
                  <MarketTableRow key={index} coin={coin} />
                ))}
              </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default MarketsPage;