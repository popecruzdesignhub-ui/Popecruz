import React, { useState } from 'react';
import { 
  BotIcon, 
  TrendingUpIcon, 
  PlayIcon, 
  PauseIcon, 
  StopIcon, 
  PlusIcon,
  SettingsIcon,
  SearchIcon,
  FilterIcon,
  AlertIcon
} from './Icons';
import { useLanguage } from '../contexts/LanguageContext';

type Tab = 'dashboard' | 'marketplace';

const TradingBotsPage: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const [activeBots, setActiveBots] = useState([
    { id: 1, name: 'Dopamine Scalper', pair: 'BTC/USDT', type: 'Grid', pnl: 45.20, pnlPercent: 2.3, status: 'Running', investment: 1000 },
    { id: 2, name: 'Serotonin Swing', pair: 'ETH/USDT', type: 'DCA', pnl: -12.50, pnlPercent: -0.5, status: 'Paused', investment: 500 },
  ]);

  const [strategies] = useState([
    { id: 's1', name: 'Spot Grid', desc: 'Buy low and sell high automatically 24/7.', minInvest: 50, users: '1.2M', risk: 'Low' },
    { id: 's2', name: 'Futures Grid', desc: 'Amplify purchasing power with leverage.', minInvest: 100, users: '450K', risk: 'High' },
    { id: 's3', name: 'Rebalancing Bot', desc: 'Keep your portfolio balanced automatically.', minInvest: 200, users: '89K', risk: 'Low' },
    { id: 's4', name: 'DCA (Dollar-Cost Average)', desc: 'Invest periodically to reduce volatility impact.', minInvest: 10, users: '2.5M', risk: 'Low' },
    { id: 's5', name: 'Amygdala Panic Buyer', desc: 'Buys aggressively when fear index is high.', minInvest: 500, users: '12K', risk: 'Very High' },
    { id: 's6', name: 'Prefrontal Planner', desc: 'Long-term executing strategy based on fundamentals.', minInvest: 1000, users: '56K', risk: 'Moderate' },
  ]);

  const toggleBotStatus = (id: number) => {
    setActiveBots(prev => prev.map(bot => {
      if (bot.id === id) {
        return { ...bot, status: bot.status === 'Running' ? 'Paused' : 'Running' };
      }
      return bot;
    }));
  };

  const stopBot = (id: number) => {
    if (confirm('Are you sure you want to stop this bot? Positions will be sold at market price.')) {
      setActiveBots(prev => prev.filter(bot => bot.id !== id));
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 min-h-screen animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
             <BotIcon className="w-8 h-8 text-binance-yellow" />
             Trading Bots
           </h1>
           <p className="text-gray-500 dark:text-binance-text-gray mt-2">Automate your emotional trading strategies.</p>
        </div>
        <button 
          onClick={() => setActiveTab('marketplace')}
          className="bg-binance-yellow hover:bg-binance-yellow-hover text-black font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          Create Bot
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 border-b border-gray-200 dark:border-binance-gray mb-8">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`pb-4 text-sm font-medium transition-colors relative ${activeTab === 'dashboard' ? 'text-binance-yellow' : 'text-gray-500 dark:text-binance-text-gray hover:text-gray-900 dark:hover:text-white'}`}
        >
          My Dashboard
          {activeTab === 'dashboard' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-binance-yellow"></div>}
        </button>
        <button 
          onClick={() => setActiveTab('marketplace')}
          className={`pb-4 text-sm font-medium transition-colors relative ${activeTab === 'marketplace' ? 'text-binance-yellow' : 'text-gray-500 dark:text-binance-text-gray hover:text-gray-900 dark:hover:text-white'}`}
        >
          Bot Marketplace
          {activeTab === 'marketplace' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-binance-yellow"></div>}
        </button>
      </div>

      {activeTab === 'dashboard' ? (
        <div className="space-y-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#1e2329] p-6 rounded-2xl border border-gray-200 dark:border-[#2b3139]">
               <div className="text-gray-500 dark:text-binance-text-gray text-sm mb-1">Total Investment</div>
               <div className="text-2xl font-bold text-gray-900 dark:text-white">$1,500.00</div>
            </div>
            <div className="bg-white dark:bg-[#1e2329] p-6 rounded-2xl border border-gray-200 dark:border-[#2b3139]">
               <div className="text-gray-500 dark:text-binance-text-gray text-sm mb-1">Total Profit (PnL)</div>
               <div className="text-2xl font-bold text-binance-green">+$32.70 <span className="text-sm font-normal">(+2.18%)</span></div>
            </div>
            <div className="bg-white dark:bg-[#1e2329] p-6 rounded-2xl border border-gray-200 dark:border-[#2b3139]">
               <div className="text-gray-500 dark:text-binance-text-gray text-sm mb-1">Active Bots</div>
               <div className="text-2xl font-bold text-gray-900 dark:text-white">{activeBots.length}</div>
            </div>
          </div>

          {/* Active Bots List */}
          <div className="bg-white dark:bg-[#1e2329] rounded-2xl border border-gray-200 dark:border-[#2b3139] overflow-hidden">
             <div className="p-6 border-b border-gray-200 dark:border-[#2b3139] flex justify-between items-center">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Active Bots</h3>
                <button className="text-gray-500 dark:text-binance-text-gray hover:text-binance-yellow transition-colors">
                  <SettingsIcon className="w-5 h-5" />
                </button>
             </div>
             
             {activeBots.length > 0 ? (
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-gray-50 dark:bg-[#2b3139]/30 text-gray-500 dark:text-binance-text-gray text-xs uppercase">
                     <tr>
                       <th className="px-6 py-4">Bot Name</th>
                       <th className="px-6 py-4">Pair</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4 text-right">Investment</th>
                       <th className="px-6 py-4 text-right">Total PnL</th>
                       <th className="px-6 py-4 text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200 dark:divide-[#2b3139]">
                     {activeBots.map(bot => (
                       <tr key={bot.id} className="hover:bg-gray-50 dark:hover:bg-[#2b3139]/20 transition-colors">
                         <td className="px-6 py-4">
                           <div className="font-medium text-gray-900 dark:text-white">{bot.name}</div>
                           <div className="text-xs text-gray-500 dark:text-binance-text-gray">{bot.type}</div>
                         </td>
                         <td className="px-6 py-4 text-gray-900 dark:text-white">{bot.pair}</td>
                         <td className="px-6 py-4">
                           <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                             bot.status === 'Running' 
                               ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                               : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                           }`}>
                             <span className={`w-1.5 h-1.5 rounded-full ${bot.status === 'Running' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></span>
                             {bot.status}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-right text-gray-900 dark:text-white">${bot.investment.toLocaleString()}</td>
                         <td className={`px-6 py-4 text-right font-medium ${bot.pnl >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                           {bot.pnl >= 0 ? '+' : ''}{bot.pnl.toFixed(2)} ({bot.pnlPercent}%)
                         </td>
                         <td className="px-6 py-4 text-right">
                           <div className="flex items-center justify-end gap-2">
                             <button 
                               onClick={() => toggleBotStatus(bot.id)}
                               className="p-1.5 text-gray-500 dark:text-binance-text-gray hover:bg-gray-100 dark:hover:bg-[#2b3139] rounded-lg transition-colors"
                               title={bot.status === 'Running' ? "Pause" : "Resume"}
                             >
                               {bot.status === 'Running' ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
                             </button>
                             <button 
                               onClick={() => stopBot(bot.id)}
                               className="p-1.5 text-binance-red hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                               title="Stop"
                             >
                               <StopIcon className="w-4 h-4" />
                             </button>
                           </div>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
             ) : (
               <div className="p-12 text-center text-gray-500 dark:text-binance-text-gray">
                 <BotIcon className="w-12 h-12 mx-auto mb-4 opacity-20" />
                 <p>No active bots running.</p>
                 <button 
                   onClick={() => setActiveTab('marketplace')}
                   className="text-binance-yellow hover:underline mt-2"
                 >
                   Explore Strategies
                 </button>
               </div>
             )}
          </div>
        </div>
      ) : (
        <div>
          {/* Marketplace Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
             <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search strategies (e.g., Grid, DCA)" 
                  className="w-full bg-white dark:bg-[#1e2329] border border-gray-200 dark:border-[#2b3139] rounded-lg pl-10 pr-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:border-binance-yellow transition-colors"
                />
             </div>
             <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#1e2329] border border-gray-200 dark:border-[#2b3139] rounded-lg text-gray-700 dark:text-white hover:border-binance-yellow transition-colors">
                <FilterIcon className="w-4 h-4" />
                Filter
             </button>
          </div>

          {/* Strategies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {strategies.map(strategy => (
               <div key={strategy.id} className="bg-white dark:bg-[#1e2329] rounded-2xl border border-gray-200 dark:border-[#2b3139] p-6 hover:border-binance-yellow transition-all group cursor-pointer relative overflow-hidden">
                 <div className="flex justify-between items-start mb-4">
                    <div className="bg-binance-yellow/10 p-3 rounded-xl text-binance-yellow group-hover:bg-binance-yellow group-hover:text-black transition-colors">
                       <TrendingUpIcon className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded bg-gray-100 dark:bg-[#2b3139] text-gray-600 dark:text-gray-300`}>
                      {strategy.risk} Risk
                    </span>
                 </div>
                 
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{strategy.name}</h3>
                 <p className="text-gray-500 dark:text-binance-text-gray text-sm mb-6 line-clamp-2 h-10">
                   {strategy.desc}
                 </p>

                 <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-gray-100 dark:border-[#2b3139]">
                    <div>
                       <div className="text-xs text-gray-400 mb-1">Min Investment</div>
                       <div className="text-sm font-semibold text-gray-900 dark:text-white">${strategy.minInvest}</div>
                    </div>
                    <div className="text-right">
                       <div className="text-xs text-gray-400 mb-1">Users</div>
                       <div className="text-sm font-semibold text-gray-900 dark:text-white">{strategy.users}</div>
                    </div>
                 </div>

                 <button className="w-full bg-gray-100 dark:bg-[#2b3139] hover:bg-binance-yellow hover:text-black text-gray-900 dark:text-white font-medium py-3 rounded-xl transition-all">
                    Create
                 </button>
               </div>
             ))}
          </div>
          
          <div className="mt-8 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4 flex items-start gap-3">
             <AlertIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
             <div className="text-sm text-blue-800 dark:text-blue-300">
                <span className="font-bold block mb-1">Risk Warning</span>
                Trading bots automate your strategy but do not guarantee profits. Past performance is not indicative of future results. Please monitor your bots regularly and manage your risk appropriately.
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TradingBotsPage;