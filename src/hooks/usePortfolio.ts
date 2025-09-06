// src/hooks/usePortfolio.ts (corrected version)
'use client';

import { useState, useEffect } from 'react';
import { Portfolio, Stock } from '@/types/portfolio';
import { initialPortfolioData, calculatePortfolioTotals } from '@/data/portfolioData';
import { fetchStockData } from '@/utils/api';

export const usePortfolio = (updateInterval = 15000) => {
  const [portfolio, setPortfolio] = useState<Portfolio>(() => 
    calculatePortfolioTotals(initialPortfolioData)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateStockData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Get all stock symbols
      const symbols = portfolio.sectors.flatMap(sector => 
        sector.stocks.map(stock => stock.nseBse)
      );
      
      // Fetch updated data
      const updatedData = await fetchStockData(symbols);
      
      // Update portfolio with new data
      setPortfolio(prevPortfolio => {
        const updatedPortfolio = { ...prevPortfolio };
        
        updatedPortfolio.sectors = updatedPortfolio.sectors.map(sector => ({
          ...sector,
          stocks: sector.stocks.map(stock => {
            const updatedStock = updatedData[stock.nseBse];
            if (updatedStock) {
              const presentValue = updatedStock.cmp * stock.qty;
              const gainLoss = presentValue - stock.investment;
              const gainLossPercent = (gainLoss / stock.investment) * 100;
              
              return {
                ...stock,
                cmp: updatedStock.cmp,
                pe: updatedStock.pe,
                latestEarnings: updatedStock.eps,
                presentValue,
                gainLoss,
                gainLossPercent
              };
            }
            return stock;
          })
        }));
        
        const calculatedPortfolio = calculatePortfolioTotals(updatedPortfolio);
        calculatedPortfolio.lastUpdated = new Date();
        return calculatedPortfolio;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update stock data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial update
    updateStockData();
    
    // Set up interval for updates
    const interval = setInterval(updateStockData, updateInterval);
    
    return () => clearInterval(interval);
  }, []);

  return { portfolio, loading, error, updateStockData };
};