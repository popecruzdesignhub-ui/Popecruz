export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  icon: string;
  volume?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  timestamp: string;
}

export enum TabType {
  POPULAR = 'Popular',
  NEW_LISTING = 'New Listing'
}