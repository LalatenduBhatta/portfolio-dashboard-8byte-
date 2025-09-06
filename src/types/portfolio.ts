// src/types/portfolio.ts
export interface Stock {
  id: string;
  particular: string;
  purchasePrice: number;
  qty: number;
  investment: number;
  portfolioPercent: number;
  nseBse: string;
  cmp: number;
  presentValue: number;
  gainLoss: number;
  gainLossPercent: number;
  pe: number;
  latestEarnings: number;
  sector: string;
  stage2?: string;
  salePrice?: number;
  abhishek?: string;
}

export interface Sector {
  name: string;
  stocks: Stock[];
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
}

export interface Portfolio {
  sectors: Sector[];
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  lastUpdated: Date;
}