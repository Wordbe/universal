export interface StockData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  volume: number;
  marketCap: number;
  timestamp: number;
}

export interface StockHistoryPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  imageUrl?: string;
}

export interface FinancialData {
  revenue: number;
  revenueGrowth: number;
  netIncome: number;
  netIncomeGrowth: number;
  grossMargin: number;
  operatingMargin: number;
  eps: number;
  peRatio: number;
  marketCap: number;
  totalDebt: number;
  totalCash: number;
  freeCashFlow: number;
  quarter: string;
  year: number;
}

export interface VehicleModel {
  name: string;
  type: string;
  startingPrice: number;
  range: string;
  acceleration: string;
  topSpeed: string;
  imageUrl: string;
  features: string[];
}

export interface CompetitorData {
  name: string;
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  color: string;
}

export interface CompanyInfo {
  name: string;
  ticker: string;
  ceo: string;
  founded: number;
  headquarters: string;
  employees: number;
  description: string;
  website: string;
}
