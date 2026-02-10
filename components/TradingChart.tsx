import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CrosshairMode, IChartApi, ISeriesApi, UTCTimestamp, CandlestickData, HistogramData } from 'lightweight-charts';
import { useTheme } from '../contexts/ThemeContext';
import { CandleData } from '../hooks/useBinanceWebSocket';

interface TradingChartProps {
  latestCandle: CandleData | null;
  symbol: string;
}

const TradingChart: React.FC<TradingChartProps> = ({ latestCandle, symbol }) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  
  const { theme } = useTheme();
  const [currentHoverPrice, setCurrentHoverPrice] = useState<CandleData | null>(null);

  // Initialize Chart
  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: theme === 'dark' ? '#181a20' : '#ffffff' },
        textColor: theme === 'dark' ? '#848e9c' : '#1e2329',
      },
      grid: {
        vertLines: { color: theme === 'dark' ? '#2b3139' : '#f0f3fa' },
        horzLines: { color: theme === 'dark' ? '#2b3139' : '#f0f3fa' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      crosshair: {
        mode: CrosshairMode.Normal,
      },
      rightPriceScale: {
        borderColor: theme === 'dark' ? '#2b3139' : '#e6e8ea',
      },
      timeScale: {
        borderColor: theme === 'dark' ? '#2b3139' : '#e6e8ea',
        timeVisible: true,
      },
    });

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#0ECB81',
      downColor: '#F6465D',
      borderVisible: false,
      wickUpColor: '#0ECB81',
      wickDownColor: '#F6465D',
    });

    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '', // Overlay on main chart
    });

    volumeSeries.priceScale().applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    chartRef.current = chart;
    candlestickSeriesRef.current = candlestickSeries;
    volumeSeriesRef.current = volumeSeries;

    // Load initial historical data (Mock for now, replacing previous inline generation)
    // In a real app, you would fetch this via REST API
    const generateHistoricalData = () => {
      const initialDate = new Date();
      initialDate.setHours(initialDate.getHours() - 100); // 100 hours back
      const data: CandleData[] = [];
      let price = 65000; // Base price close to current BTC
      for (let i = 0; i < 1000; i++) {
        const time = (Math.floor(initialDate.getTime() / 1000) + i * 60) as UTCTimestamp; // 1m intervals
        const open = price;
        const change = (Math.random() - 0.5) * 50;
        const close = open + change;
        const high = Math.max(open, close) + Math.random() * 20;
        const low = Math.min(open, close) - Math.random() * 20;
        price = close;
        
        data.push({ time, open, high, low, close, volume: Math.random() * 10 });
      }
      return data;
    };

    const history = generateHistoricalData();
    candlestickSeries.setData(history);
    volumeSeries.setData(history.map(d => ({
      time: d.time,
      value: d.volume,
      color: d.close > d.open ? 'rgba(14, 203, 129, 0.3)' : 'rgba(246, 70, 93, 0.3)',
    })));

    // Crosshair Handler
    chart.subscribeCrosshairMove((param) => {
      if (param.time) {
        const priceData = param.seriesData.get(candlestickSeries) as any;
        if (priceData) setCurrentHoverPrice({ ...priceData, volume: 0 }); // Volume not strictly needed for header display here
      } else {
        setCurrentHoverPrice(null);
      }
    });

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ 
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight
        });
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [theme]);

  // Handle Real-Time Updates
  useEffect(() => {
    if (latestCandle && candlestickSeriesRef.current && volumeSeriesRef.current) {
      candlestickSeriesRef.current.update(latestCandle);
      volumeSeriesRef.current.update({
        time: latestCandle.time,
        value: latestCandle.volume,
        color: latestCandle.close > latestCandle.open ? 'rgba(14, 203, 129, 0.3)' : 'rgba(246, 70, 93, 0.3)',
      });
    }
  }, [latestCandle]);

  // Header Data Logic
  const displayData = currentHoverPrice || latestCandle || { open: 0, high: 0, low: 0, close: 0 };
  const isUp = displayData.close >= displayData.open;

  return (
    <div className="flex-1 w-full relative">
      {/* Chart Overlay Header */}
      <div className="absolute top-4 left-4 z-10 flex flex-col pointer-events-none">
        <div className="flex items-center gap-2 mb-1">
            <span className="text-base font-bold text-[#1e2329] dark:text-white">Bitcoin / U.S. Dollar</span>
            <span className="text-xs font-medium bg-gray-200 dark:bg-[#2b3139] px-1 rounded text-[#1e2329] dark:text-white">1m</span>
            <span className="text-xs font-medium text-[#848e9c]">{symbol.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className={`font-medium ${isUp ? 'text-binance-green' : 'text-binance-red'}`}>
            O<span className="ml-0.5">{displayData.open.toFixed(2)}</span>
          </span>
          <span className={`font-medium ${isUp ? 'text-binance-green' : 'text-binance-red'}`}>
            H<span className="ml-0.5">{displayData.high.toFixed(2)}</span>
          </span>
          <span className={`font-medium ${isUp ? 'text-binance-green' : 'text-binance-red'}`}>
            L<span className="ml-0.5">{displayData.low.toFixed(2)}</span>
          </span>
          <span className={`font-medium ${isUp ? 'text-binance-green' : 'text-binance-red'}`}>
            C<span className="ml-0.5">{displayData.close.toFixed(2)}</span>
          </span>
          <span className={`font-medium ${isUp ? 'text-binance-green' : 'text-binance-red'}`}>
            {isUp ? '+' : ''}{(displayData.close - displayData.open).toFixed(2)} ({((displayData.close - displayData.open) / displayData.open * 100).toFixed(2)}%)
          </span>
        </div>
      </div>

      <div ref={chartContainerRef} className="w-full h-full" />
    </div>
  );
};

export default TradingChart;