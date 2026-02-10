import React, { useEffect, useState } from 'react';
import { 
  ChevronDown, Plus, Activity, 
  Pencil, Type, Ruler, MousePointer2, TrendingUp,
  Bookmark, Settings, Camera,
  Search, Clock, Hash, Lock, Trash2, EyeOff,
  Magnet, Scaling, Undo2, Maximize2,
  Move, Minus
} from 'lucide-react';
import TradingChart from './TradingChart';
import { useBinanceWebSocket } from '../hooks/useBinanceWebSocket';

interface Tool {
  id?: string;
  icon?: any;
  label?: string;
  type?: string;
}

const DrawingToolIcon = ({ tool, activeTool, setActiveTool }: { tool: Tool, activeTool: string, setActiveTool: (id: string) => void }) => {
  if (tool.type === 'separator') {
     return <div className="w-6 h-[1px] bg-gray-200 dark:bg-[#2b3139] my-1"></div>;
  }
  
  if (!tool.id || !tool.icon) return null;

  const Icon = tool.icon;
  const isActive = activeTool === tool.id;
  
  return (
    <button 
      onClick={() => {
          if (tool.id) {
            setActiveTool(tool.id);
            // Placeholder functionality for future chart interaction integration
            console.log(`Tool selected: ${tool.label}`);
          }
      }}
      title={tool.label}
      className={`w-8 h-8 flex items-center justify-center rounded hover:bg-gray-100 dark:hover:bg-[#2b3139] cursor-pointer transition-colors ${isActive ? 'text-binance-yellow bg-gray-50 dark:bg-[#2b3139]/50' : 'text-[#848e9c]'}`}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
};

const TradePage: React.FC = () => {
  const [activeTimeframe, setActiveTimeframe] = useState('1h');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [activeTool, setActiveTool] = useState('cursor');
  
  // Real-time Data
  const { candleData, tickerData } = useBinanceWebSocket('btcusdt');

  // UTC Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeString = now.toISOString().split('T')[1].split('.')[0];
      setCurrentTime(`${timeString} UTC`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Tools Configuration
  const tools: Tool[] = [
    { id: 'cursor', icon: MousePointer2, label: 'Cursor' },
    { id: 'pan', icon: Move, label: 'Pan' },
    { type: 'separator' },
    { id: 'trendline', icon: TrendingUp, label: 'Trend Line' },
    { id: 'horizontal', icon: Minus, label: 'Horizontal Line' }, // Support/Resistance
    { id: 'fib', icon: Hash, label: 'Fibonacci Retracement' },
    { id: 'brush', icon: Pencil, label: 'Brush' },
    { id: 'text', icon: Type, label: 'Text Annotation' },
    { id: 'patterns', icon: Activity, label: 'Patterns' },
    { id: 'measure', icon: Ruler, label: 'Measure' },
    { id: 'zoom', icon: Scaling, label: 'Zoom' },
    { type: 'separator' },
    { id: 'magnet', icon: Magnet, label: 'Magnet Mode' },
    { id: 'lock', icon: Lock, label: 'Lock All Drawings' },
    { id: 'hide', icon: EyeOff, label: 'Hide All Drawings' },
    { id: 'delete', icon: Trash2, label: 'Remove Drawing Tools' },
  ];

  // Helpers
  const formatCompact = (num: number) => {
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return num.toFixed(2);
  };

  const SidebarRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex justify-between items-center text-sm py-1">
      <span className="text-[#848e9c]">{label}</span>
      <span className="text-[#1e2329] dark:text-white font-medium">{value}</span>
    </div>
  );

  const TimeframeBtn = ({ tf }: { tf: string }) => (
    <button 
      onClick={() => setActiveTimeframe(tf)}
      className={`px-2.5 py-1 rounded text-sm font-medium transition-colors ${
        activeTimeframe === tf 
          ? 'text-[#1e2329] dark:text-white font-bold bg-gray-100 dark:bg-[#2b3139]' 
          : 'text-[#848e9c] hover:text-[#1e2329] dark:hover:text-white hover:bg-gray-50 dark:hover:bg-[#2b3139]/50'
      }`}
    >
      {tf}
    </button>
  );

  const calculateProgress = (curr: number, low: number, high: number) => {
    if (!curr || !low || !high) return 50;
    const range = high - low;
    if (range === 0) return 50;
    const p = ((curr - low) / range) * 100;
    return Math.min(Math.max(p, 0), 100);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-white dark:bg-[#181a20] text-[#1e2329] dark:text-[#EAECEF] font-sans">
      
      {/* 1. Top Header */}
      <div className="px-5 py-4 bg-white dark:bg-[#181a20] border-b border-gray-200 dark:border-[#2b3139]">
        <h1 className="text-xl font-bold mb-4 text-[#1e2329] dark:text-white">Fundamental & Technical Outlook</h1>
        <div className="flex gap-8 text-sm font-medium text-[#848e9c]">
          <button className="text-[#1e2329] dark:text-white border-b-2 border-binance-yellow pb-2 -mb-[17px]">
            Personal Trading Chart
          </button>
          <button className="hover:text-[#1e2329] dark:hover:text-white transition-colors">
            Track All Markets
          </button>
          <button className="hover:text-[#1e2329] dark:hover:text-white transition-colors">
            Economic Calendar
          </button>
          <button className="hover:text-[#1e2329] dark:hover:text-white transition-colors">
            Technical Analysis (BTCUSD)
          </button>
        </div>
      </div>

      {/* 2. Main Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Drawing Toolbar */}
        <div className="w-[52px] border-r border-gray-200 dark:border-[#2b3139] flex flex-col items-center py-4 gap-2 bg-white dark:bg-[#181a20] overflow-y-auto no-scrollbar">
          {tools.map((tool, index) => (
             <DrawingToolIcon 
                key={tool.id || index} 
                tool={tool} 
                activeTool={activeTool}
                setActiveTool={setActiveTool}
             />
          ))}
        </div>

        {/* Center Chart Area */}
        <div className="flex-1 flex flex-col relative bg-white dark:bg-[#181a20]">
          
          {/* Top Chart Toolbar */}
          <div className="h-12 border-b border-gray-200 dark:border-[#2b3139] flex items-center px-4 justify-between">
            <div className="flex items-center gap-4">
               {/* Search */}
               <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2b3139] px-2 py-1.5 rounded transition-colors group">
                 <Search className="w-4 h-4 text-[#848e9c] group-hover:text-[#1e2329] dark:group-hover:text-white" />
                 <span className="font-semibold text-[#1e2329] dark:text-white text-sm">BTCUSD</span>
               </div>
               
               {/* Add Compare */}
               <div className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#2b3139] cursor-pointer text-[#848e9c] hover:text-[#1e2329] dark:hover:text-white">
                 <Plus className="w-5 h-5" />
               </div>

               <div className="w-[1px] h-5 bg-gray-200 dark:bg-[#2b3139]"></div>

               {/* Timeframes */}
               <div className="flex items-center gap-0.5">
                 <TimeframeBtn tf="1m" />
                 <TimeframeBtn tf="30m" />
                 <TimeframeBtn tf="1h" />
                 <div className="w-6 h-6 flex items-center justify-center cursor-pointer text-[#848e9c] hover:text-[#1e2329]">
                   <ChevronDown className="w-3.5 h-3.5" />
                 </div>
               </div>

               <div className="w-[1px] h-5 bg-gray-200 dark:bg-[#2b3139]"></div>

               {/* Indicators */}
               <div className="flex items-center gap-1.5 px-2 py-1 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2b3139] rounded text-[#848e9c] hover:text-[#1e2329] dark:hover:text-white transition-colors">
                 <Activity className="w-4 h-4" />
                 <span className="text-sm font-medium">Indicators</span>
                 <ChevronDown className="w-3.5 h-3.5" />
               </div>
            </div>

            {/* Right Toolbar Actions */}
            <div className="flex items-center gap-3 text-[#848e9c]">
               <div className="flex items-center gap-0.5 border-r border-gray-200 dark:border-[#2b3139] pr-3">
                 <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-[#2b3139] rounded"><Undo2 className="w-4 h-4" /></button>
                 <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-[#2b3139] rounded rotate-180"><Undo2 className="w-4 h-4" /></button>
               </div>
               <Settings className="w-4 h-4 cursor-pointer hover:text-[#1e2329] dark:hover:text-white" />
               <Maximize2 className="w-4 h-4 cursor-pointer hover:text-[#1e2329] dark:hover:text-white" />
               <Camera className="w-4 h-4 cursor-pointer hover:text-[#1e2329] dark:hover:text-white" />
               <button className="bg-binance-yellow hover:bg-binance-yellow-hover text-black text-xs font-semibold px-3 py-1.5 rounded transition-colors">
                 Publish
               </button>
            </div>
          </div>

          {/* Chart Component */}
          <TradingChart latestCandle={candleData} symbol="btcusdt" />
          
          {/* Bottom Time Ranges */}
          <div className="h-10 border-t border-gray-200 dark:border-[#2b3139] flex items-center px-4 justify-between bg-white dark:bg-[#181a20]">
            <div className="flex items-center gap-0.5">
              {['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'ALL'].map(range => (
                <button 
                  key={range} 
                  className="px-2 py-1 text-[11px] font-bold text-[#848e9c] hover:text-[#1e2329] dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#2b3139] rounded transition-colors"
                >
                  {range}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4 text-xs font-mono text-[#1e2329] dark:text-[#EAECEF]">
              <div className="flex items-center gap-1.5 cursor-pointer hover:text-binance-yellow">
                <span className="w-2 h-2 rounded-full bg-binance-green"></span>
                <span className="text-[#848e9c]">%</span>
                <span>log</span>
                <span className="text-binance-yellow">auto</span>
              </div>
              <div className="flex items-center gap-1">
                 <Clock className="w-3 h-3 text-[#848e9c]" />
                 <span>{currentTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Right Sidebar */}
        <div className="w-[300px] border-l border-gray-200 dark:border-[#2b3139] bg-white dark:bg-[#181a20] flex flex-col">
          
          {/* Header Info */}
          <div className="p-4 border-b border-gray-200 dark:border-[#2b3139]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                 <h3 className="text-lg font-bold text-[#1e2329] dark:text-white">BTCUSD</h3>
                 <span className="text-xs bg-gray-200 dark:bg-[#2b3139] px-1 rounded text-[#848e9c]">PERP</span>
              </div>
              <Bookmark className="w-5 h-5 text-[#848e9c] cursor-pointer hover:text-binance-yellow" />
            </div>

            {/* Last Price Big */}
            <div className="flex items-center justify-between mb-2">
               <span className={`text-2xl font-bold ${(tickerData?.priceChangePercent || 0) >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                 {tickerData?.lastPrice.toLocaleString(undefined, {minimumFractionDigits: 2}) || '---.--'}
               </span>
               <span className={`text-lg font-bold ${(tickerData?.priceChangePercent || 0) >= 0 ? 'text-binance-green' : 'text-binance-red'}`}>
                 {tickerData?.priceChangePercent.toFixed(2) || '0.00'}%
               </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-bold text-binance-green mb-5 uppercase tracking-wide">
               <div className="w-1.5 h-1.5 rounded-full bg-binance-green animate-pulse"></div>
               Market open
            </div>

            {/* Order Book Sim */}
            <div className="space-y-1 mb-6">
               <div className="flex justify-between items-center bg-[#0ECB81]/10 rounded px-2 py-1.5">
                  <span className="text-xs font-mono text-[#0ECB81] font-medium">
                    {tickerData ? (tickerData.lastPrice * 0.9995).toFixed(2) : '---'}
                  </span>
                  <span className="text-xs font-mono text-[#0ECB81]">0.00003954</span>
               </div>
               <div className="flex justify-between items-center bg-[#F6465D]/10 rounded px-2 py-1.5">
                  <span className="text-xs font-mono text-[#F6465D] font-medium">
                    {tickerData ? (tickerData.lastPrice * 1.0005).toFixed(2) : '---'}
                  </span>
                  <span className="text-xs font-mono text-[#F6465D]">0.06406686</span>
               </div>
            </div>

            {/* Ranges */}
            <div className="space-y-5">
               <div>
                  <div className="flex justify-between text-[11px] text-[#848e9c] font-medium mb-1.5">
                     <span>{tickerData ? tickerData.lowPrice.toLocaleString() : '---'}</span>
                     <span className="uppercase tracking-wider text-center">Day's Range</span>
                     <span>{tickerData ? tickerData.highPrice.toLocaleString() : '---'}</span>
                  </div>
                  <div className="relative h-1 bg-gray-200 dark:bg-[#2b3139] rounded-full overflow-visible">
                     <div className="absolute top-0 left-0 w-full h-full bg-[#2b3139] rounded-full opacity-30"></div>
                     <div 
                        className="absolute top-1/2 -translate-y-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-binance-yellow transition-all duration-500"
                        style={{ left: `${calculateProgress(tickerData?.lastPrice || 0, tickerData?.lowPrice || 0, tickerData?.highPrice || 0)}%` }}
                     ></div>
                  </div>
               </div>

               <div>
                  <div className="flex justify-between text-[11px] text-[#848e9c] font-medium mb-1.5">
                     <span>52,000</span>
                     <span className="uppercase tracking-wider text-center">52WK Range</span>
                     <span>104,000</span>
                  </div>
                  <div className="relative h-1 bg-gray-200 dark:bg-[#2b3139] rounded-full overflow-visible">
                     <div className="absolute top-0 left-[10%] w-[40%] h-full bg-[#848e9c] rounded-full opacity-50"></div>
                     <div 
                        className="absolute top-1/2 -translate-y-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px] border-b-binance-yellow transition-all duration-500"
                        style={{ left: `${calculateProgress(tickerData?.lastPrice || 0, 52000, 104000)}%` }}
                     ></div>
                  </div>
               </div>
            </div>
          </div>

          {/* Key Stats */}
          <div className="p-4 flex-1">
             <h4 className="font-bold text-[#1e2329] dark:text-white mb-4">Key stats</h4>
             
             <div className="space-y-3">
                <SidebarRow label="Volume" value={tickerData ? formatCompact(tickerData.volume) : '---'} />
                <SidebarRow label="Quote Volume" value={tickerData ? formatCompact(tickerData.quoteVolume) : '---'} />
                <SidebarRow label="Trading volume 24h" value={tickerData ? formatCompact(tickerData.quoteVolume) : '---'} />
                <SidebarRow label="Market capitalization" value={tickerData ? formatCompact(tickerData.lastPrice * 19000000) : '---'} />
             </div>

             <div className="mt-6 flex justify-center">
                <button className="bg-gray-100 dark:bg-[#2b3139] rounded-full p-1.5 hover:bg-gray-200 dark:hover:bg-[#383e47] transition-colors">
                   <ChevronDown className="w-5 h-5 text-[#848e9c]" />
                </button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TradePage;