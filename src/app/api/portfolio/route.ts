// src/app/api/portfolio/route.ts
import { NextResponse } from 'next/server';
import { initialPortfolioData, calculatePortfolioTotals } from '@/data/portfolioData';

export async function GET() {
  const portfolio = calculatePortfolioTotals(initialPortfolioData);
  return NextResponse.json(portfolio);
}