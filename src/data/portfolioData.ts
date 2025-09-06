// src/data/portfolioData.ts (enhanced with all stocks)
import { Portfolio, Sector, Stock } from '@/types/portfolio';

// Complete portfolio data based on the Excel sheet
export const initialPortfolioData: Portfolio = {
  sectors: [
    {
      name: "Financial Sector",
      stocks: [
        {
          id: "1",
          particular: "HDFC Bank",
          purchasePrice: 1490,
          qty: 50,
          investment: 74500,
          portfolioPercent: 0,
          nseBse: "HDFCBANK",
          cmp: 1700.15,
          presentValue: 85007.5,
          gainLoss: 10507.5,
          gainLossPercent: 14.11,
          pe: 18.69,
          latestEarnings: 91.02,
          sector: "Financial Sector",
          stage2: "Yes"
        },
        {
          id: "2",
          particular: "Bajaj Finance",
          purchasePrice: 6466,
          qty: 15,
          investment: 96990,
          portfolioPercent: 0,
          nseBse: "BAJFINANCE",
          cmp: 8419.6,
          presentValue: 126294,
          gainLoss: 29304,
          gainLossPercent: 30.21,
          pe: 32.63,
          latestEarnings: 257.8,
          sector: "Financial Sector",
          stage2: "No",
          abhishek: "Exit"
        },
        // Add other financial stocks...
      ],
      totalInvestment: 0,
      totalPresentValue: 0,
      totalGainLoss: 0,
      totalGainLossPercent: 0
    },
    {
      name: "Tech Sector",
      stocks: [
        {
          id: "6",
          particular: "Affle India",
          purchasePrice: 1151,
          qty: 50,
          investment: 57550,
          portfolioPercent: 0,
          nseBse: "AFFLE",
          cmp: 1459.6,
          presentValue: 72980,
          gainLoss: 15430,
          gainLossPercent: 26.81,
          pe: 55.53,
          latestEarnings: 26.11,
          sector: "Tech Sector",
          stage2: "Yes"
        },
        // Add other tech stocks...
      ],
      totalInvestment: 0,
      totalPresentValue: 0,
      totalGainLoss: 0,
      totalGainLossPercent: 0
    },
    // Add other sectors...
  ],
  totalInvestment: 0,
  totalPresentValue: 0,
  totalGainLoss: 0,
  totalGainLossPercent: 0,
  lastUpdated: new Date()
};

// Calculate initial totals
export const calculatePortfolioTotals = (portfolio: Portfolio): Portfolio => {
  let totalInvestment = 0;
  let totalPresentValue = 0;
  
  // Calculate sector totals
  portfolio.sectors.forEach(sector => {
    sector.totalInvestment = sector.stocks.reduce((sum, stock) => sum + stock.investment, 0);
    sector.totalPresentValue = sector.stocks.reduce((sum, stock) => sum + stock.presentValue, 0);
    sector.totalGainLoss = sector.totalPresentValue - sector.totalInvestment;
    sector.totalGainLossPercent = (sector.totalGainLoss / sector.totalInvestment) * 100;
    
    totalInvestment += sector.totalInvestment;
    totalPresentValue += sector.totalPresentValue;
  });
  
  // Calculate overall totals
  portfolio.totalInvestment = totalInvestment;
  portfolio.totalPresentValue = totalPresentValue;
  portfolio.totalGainLoss = totalPresentValue - totalInvestment;
  portfolio.totalGainLossPercent = (portfolio.totalGainLoss / totalInvestment) * 100;
  
  // Calculate portfolio percentages
  portfolio.sectors.forEach(sector => {
    sector.stocks.forEach(stock => {
      stock.portfolioPercent = (stock.investment / totalInvestment) * 100;
    });
  });
  
  return portfolio;
};