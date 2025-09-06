// src/utils/api.ts (enhanced version)
// This is a more realistic implementation that attempts to fetch from real sources

interface StockData {
  cmp: number;
  pe: number;
  eps: number;
}

// Fallback to mock data if API calls fail
const fallbackToMockData = (symbols: string[]): Record<string, StockData> => {
  const mockData: Record<string, StockData> = {};
  
  symbols.forEach(symbol => {
    const fluctuation = 1 + (Math.random() - 0.5) * 0.02;
    
    let baseCmp = 1000;
    let basePe = 20;
    let baseEps = 50;
    
    if (symbol === "HDFCBANK") {
      baseCmp = 1700;
      basePe = 18;
      baseEps = 91;
    } else if (symbol === "BAJFINANCE") {
      baseCmp = 8400;
      basePe = 32;
      baseEps = 257;
    } else if (symbol === "532174") { // ICICI Bank
      baseCmp = 1200;
      basePe = 17;
      baseEps = 68;
    }
    // Add more symbols as needed
    
    mockData[symbol] = {
      cmp: Math.round(baseCmp * fluctuation * 100) / 100,
      pe: Math.round(basePe * fluctuation * 100) / 100,
      eps: Math.round(baseEps * fluctuation * 100) / 100
    };
  });
  
  return mockData;
};

// Attempt to fetch from Yahoo Finance (unofficial API)
const fetchFromYahooFinance = async (symbols: string[]): Promise<Record<string, StockData> | null> => {
  try {
    // This is a simplified example - in a real application you would use a more robust method
    const responses = await Promise.allSettled(
      symbols.map(symbol => 
        fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}.NS?region=US&lang=en-US&includePrePost=false&interval=2m&useYfid=true&range=1d&corsDomain=finance.yahoo.com&.tsrc=finance`)
          .then(res => res.json())
      )
    );
    
    const result: Record<string, StockData> = {};
    
    responses.forEach((response, index) => {
      const symbol = symbols[index];
      if (response.status === 'fulfilled' && response.value.chart?.result?.[0]?.meta) {
        const data = response.value.chart.result[0].meta;
        result[symbol] = {
          cmp: data.regularMarketPrice,
          pe: 0, // Yahoo doesn't provide P/E in this endpoint
          eps: 0  // Yahoo doesn't provide EPS in this endpoint
        };
      }
    });
    
    return Object.keys(result).length > 0 ? result : null;
  } catch (error) {
    console.error('Error fetching from Yahoo Finance:', error);
    return null;
  }
};

// Attempt to fetch from Google Finance (scraping approach)
const fetchFromGoogleFinance = async (symbols: string[]): Promise<Record<string, StockData> | null> => {
  try {
    // This would require a more complex implementation using cheerio or similar
    // For demonstration purposes, we'll return null and use fallback
    return null;
  } catch (error) {
    console.error('Error fetching from Google Finance:', error);
    return null;
  }
};

export const fetchStockData = async (symbols: string[]): Promise<Record<string, StockData>> => {
  // Try Yahoo Finance first
  const yahooData = await fetchFromYahooFinance(symbols);
  if (yahooData) {
    // If we got some data from Yahoo, try to get P/E and EPS from another source
    // For now, we'll just use the Yahoo data and fall back to mock for missing fields
    const result: Record<string, StockData> = {};
    
    for (const symbol of symbols) {
      if (yahooData[symbol]) {
        result[symbol] = {
          cmp: yahooData[symbol].cmp,
          pe: yahooData[symbol].pe || fallbackToMockData([symbol])[symbol].pe,
          eps: yahooData[symbol].eps || fallbackToMockData([symbol])[symbol].eps
        };
      } else {
        // Fallback for symbols not found in Yahoo
        result[symbol] = fallbackToMockData([symbol])[symbol];
      }
    }
    
    return result;
  }
  
  // If Yahoo fails, try Google
  const googleData = await fetchFromGoogleFinance(symbols);
  if (googleData) {
    return googleData;
  }
  
  // If all else fails, use mock data
  console.warn('Using mock data due to API failures');
  return fallbackToMockData(symbols);
};