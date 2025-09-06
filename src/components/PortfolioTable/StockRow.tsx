// src/components/PortfolioTable/StockRow.tsx
'use client';

import { Stock } from '@/types/portfolio';

interface StockRowProps {
  stock: Stock;
  isEven: boolean;
}

const StockRow = ({ stock, isEven }: StockRowProps) => {
  return (
    <tr className={isEven ? 'bg-gray-50' : 'bg-white'}>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {stock.particular}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.purchasePrice.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.qty}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.investment.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.portfolioPercent.toFixed(2)}%
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.nseBse}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.cmp.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.presentValue.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
        stock.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'
      }`}>
        {stock.gainLoss.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.pe.toFixed(2)}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {stock.latestEarnings.toFixed(2)}
      </td>
    </tr>
  );
};

export default StockRow;