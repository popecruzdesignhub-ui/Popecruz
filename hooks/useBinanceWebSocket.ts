import { useEffect, useRef, useState } from 'react';
import { UTCTimestamp } from 'lightweight-charts';

export interface CandleData {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface TickerData {
  symbol: string;
  lastPrice: number;
  priceChange: number;
  priceChangePercent: number;
  highPrice: number;
  lowPrice: number;
  volume: number;
  quoteVolume: number;
}

export const useBinanceWebSocket = (symbol: string = 'btcusdt') => {
  const [candleData, setCandleData] = useState<CandleData | null>(null);
  const [tickerData, setTickerData] = useState<TickerData | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to both kline (1m) and ticker streams
    const streamUrl = `wss://stream.binance.com:9443/stream?streams=${symbol}@kline_1m/${symbol}@ticker`;
    
    const ws = new WebSocket(streamUrl);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      // Handle Kline (Candlestick) Data
      if (message.stream === `${symbol}@kline_1m`) {
        const k = message.data.k;
        const newCandle: CandleData = {
          time: (k.t / 1000) as UTCTimestamp,
          open: parseFloat(k.o),
          high: parseFloat(k.h),
          low: parseFloat(k.l),
          close: parseFloat(k.c),
          volume: parseFloat(k.v),
        };
        setCandleData(newCandle);
      }

      // Handle Ticker Data
      if (message.stream === `${symbol}@ticker`) {
        const t = message.data;
        setTickerData({
          symbol: t.s,
          lastPrice: parseFloat(t.c),
          priceChange: parseFloat(t.p),
          priceChangePercent: parseFloat(t.P),
          highPrice: parseFloat(t.h),
          lowPrice: parseFloat(t.l),
          volume: parseFloat(t.v),
          quoteVolume: parseFloat(t.q),
        });
      }
    };

    ws.onerror = (error) => {
      console.error('Binance WebSocket Error:', error);
    };

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, [symbol]);

  return { candleData, tickerData };
};