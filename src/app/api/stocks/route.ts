// src/app/api/stocks/route.ts
import { NextRequest, NextResponse } from 'next/server';

// Mock API endpoint for stock data
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const symbols = searchParams.get('symbols');

  if (!symbols) {
    return NextResponse.json({ error: 'Symbols parameter is required' }, { status: 400 });
  }

  const symbolList = symbols.split(',');

  // In a real application, you would fetch from Yahoo/Google Finance APIs here
  // This is a mock implementation
  const mockData: Record<string, { cmp: number; pe: number; eps: number }> = {};

  symbolList.forEach(symbol => {
    // Generate random fluctuations around current values
    const fluctuation = 1 + (Math.random() - 0.5) * 0.02; // ±1% fluctuation

    // Base values for demonstration
    let baseCmp = 1000;
    let basePe = 20;
    let baseEps = 50;

    // Set different base values for some known stocks
    if (symbol === "HDFCBANK") {
      baseCmp = 1700;
      basePe = 18;
      baseEps = 91;
    } else if (symbol === "BAJFINANCE") {
      baseCmp = 8400;
      basePe = 32;
      baseEps = 257;
    }
    // Add more specific cases as needed

    mockData[symbol] = {
      cmp: Math.round(baseCmp * fluctuation * 100) / 100,
      pe: Math.round(basePe * fluctuation * 100) / 100,
      eps: Math.round(baseEps * fluctuation * 100) / 100
    };
  });

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return NextResponse.json(mockData);
}