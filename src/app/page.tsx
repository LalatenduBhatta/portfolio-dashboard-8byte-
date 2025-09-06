// src/app/page.tsx
'use client';

import { usePortfolio } from '@/hooks/usePortfolio';
import PortfolioTable from '@/components/PortfolioTable';
import LoadingSpinner from '@/components/UI/LoadingSpinner';
import ErrorMessage from '@/components/UI/ErrorMessage';
import { useState, useEffect } from 'react';

export default function Home() {
  const { portfolio, loading, error } = usePortfolio();
  const [formattedTime, setFormattedTime] = useState('');

  useEffect(() => {
    // Format time on client side only to avoid hydration mismatch
    setFormattedTime(portfolio.lastUpdated.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false // Use 24-hour format to match server
    }));
  }, [portfolio.lastUpdated]);

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Portfolio Dashboard</h1>
          <div className="text-gray-600 mt-2 flex items-center">
            Last updated: {formattedTime || 'Loading...'}
            {loading && <LoadingSpinner size="sm" className="ml-2" />}
          </div>
        </div>
        
        <PortfolioTable portfolio={portfolio} />
        
        <div className="mt-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Portfolio Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded">
              <p className="text-sm text-blue-700">Total Investment</p>
              <p className="text-2xl font-bold">
                ₹{portfolio.totalInvestment.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2
                })}
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded">
              <p className="text-sm text-green-700">Current Value</p>
              <p className="text-2xl font-bold">
                ₹{portfolio.totalPresentValue.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2
                })}
              </p>
            </div>
            <div className={`p-4 rounded ${
              portfolio.totalGainLoss >= 0 ? 'bg-green-50' : 'bg-red-50'
            }`}>
              <p className="text-sm">Total Gain/Loss</p>
              <p className={`text-2xl font-bold ${
                portfolio.totalGainLoss >= 0 ? 'text-green-700' : 'text-red-700'
              }`}>
                ₹{portfolio.totalGainLoss.toLocaleString('en-IN', {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2
                })}
              </p>
            </div>
            <div className={`p-4 rounded ${
              portfolio.totalGainLossPercent >= 0 ? 'bg-green-50' : 'bg-red-50'
            }`}>
              <p className="text-sm">Gain/Loss %</p>
              <p className={`text-2xl font-bold ${
                portfolio.totalGainLossPercent >= 0 ? 'text-green-700' : 'text-red-700'
              }`}>
                {portfolio.totalGainLossPercent.toFixed(2)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}