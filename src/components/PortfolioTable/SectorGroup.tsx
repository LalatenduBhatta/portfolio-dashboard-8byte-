// src/components/PortfolioTable/SectorGroup.tsx
'use client';

import { Sector } from '@/types/portfolio';
import StockRow from './StockRow';

interface SectorGroupProps {
  sector: Sector;
  isEven: boolean;
}

const SectorGroup = ({ sector, isEven }: SectorGroupProps) => {
  return (
    <>
      <tr className={isEven ? 'bg-gray-50' : 'bg-white'}>
        <td colSpan={11} className="px-6 py-3 font-bold text-lg bg-blue-50">
          {sector.name}
        </td>
      </tr>
      {sector.stocks.map((stock, index) => (
        <StockRow key={stock.id} stock={stock} isEven={index % 2 === 0} />
      ))}
      <tr className={isEven ? 'bg-gray-100' : 'bg-gray-50'}>
        <td className="px-6 py-2 font-bold">Sector Total</td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2 font-bold">
          {sector.totalInvestment.toLocaleString('en-IN', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2
          })}
        </td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2 font-bold">
          {sector.totalPresentValue.toLocaleString('en-IN', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2
          })}
        </td>
        <td className={`px-6 py-2 font-bold ${
          sector.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {sector.totalGainLoss.toLocaleString('en-IN', {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2
          })}
        </td>
        <td className="px-6 py-2"></td>
        <td className="px-6 py-2"></td>
      </tr>
    </>
  );
};

export default SectorGroup;