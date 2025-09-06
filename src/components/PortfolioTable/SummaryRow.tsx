// src/components/PortfolioTable/SummaryRow.tsx
'use client';

import { Portfolio } from '@/types/portfolio';

interface SummaryRowProps {
  portfolio: Portfolio;
}

const SummaryRow = ({ portfolio }: SummaryRowProps) => {
  return (
    <tr className="bg-gray-100 font-bold">
      <td className="px-6 py-4 whitespace-nowrap text-sm">Portfolio Total</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        {portfolio.totalInvestment.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">100%</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        {portfolio.totalPresentValue.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className={`px-6 py-4 whitespace-nowrap text-sm ${
        portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
      }`}>
        {portfolio.totalGainLoss.toLocaleString('en-IN', {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2
        })}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
      <td className="px-6 py-4 whitespace-nowrap text-sm"></td>
    </tr>
  );
};

export default SummaryRow;