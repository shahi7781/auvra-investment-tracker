export function calculateUnits(amount, nav) {
  const investedAmount = Number(amount || 0);
  const price = Number(nav || 0);

  if (investedAmount <= 0 || price <= 0) return 0;

  return investedAmount / price;
}

export function calculatePortfolioHoldings(monthlyEntries) {
  const holdings = {
    nifty: {
      totalInvested: 0,
      totalUnits: 0,
      avgPrice: 0,
    },
    gold: {
      totalInvested: 0,
      totalUnits: 0,
      avgPrice: 0,
    },
    midcap: {
      totalInvested: 0,
      totalUnits: 0,
      avgPrice: 0,
    },
  };

  Object.values(monthlyEntries).forEach((entry) => {
    ["nifty", "gold", "midcap"].forEach((asset) => {
      const amount = Number(entry.actual?.[asset]?.amount || 0);
      const nav = Number(entry.actual?.[asset]?.nav || 0);
      const savedUnits = Number(entry.actual?.[asset]?.units || 0);

      const calculatedUnits =
        amount > 0 && nav > 0
          ? amount / nav
          : savedUnits > 0
            ? savedUnits
            : 0;

      holdings[asset].totalInvested += amount;
      holdings[asset].totalUnits += calculatedUnits;
    });
  });

  ["nifty", "gold", "midcap"].forEach((asset) => {
    holdings[asset].avgPrice =
      holdings[asset].totalUnits > 0
        ? holdings[asset].totalInvested / holdings[asset].totalUnits
        : 0;
  });

  return holdings;
}

export function calculatePortfolioValue(holdings = {}, currentPrices = {}) {
  const safeHoldings = {
    nifty: holdings?.nifty || {},
    gold: holdings?.gold || {},
    midcap: holdings?.midcap || {},
  };

  const safePrices = {
    nifty: Number(currentPrices?.nifty || 0),
    gold: Number(currentPrices?.gold || 0),
    midcap: Number(currentPrices?.midcap || 0),
  };

  const values = {
    nifty: Number(safeHoldings.nifty.totalUnits || 0) * safePrices.nifty,
    gold: Number(safeHoldings.gold.totalUnits || 0) * safePrices.gold,
    midcap: Number(safeHoldings.midcap.totalUnits || 0) * safePrices.midcap,
  };

  const total = values.nifty + values.gold + values.midcap;

  return {
    ...values,
    total,
  };
}

export function calculateProfitLoss(holdings = {}, portfolioValue = {}) {
  const safeHoldings = {
    nifty: holdings?.nifty || {},
    gold: holdings?.gold || {},
    midcap: holdings?.midcap || {},
  };

  const safePortfolioValue = {
    nifty: Number(portfolioValue?.nifty || 0),
    gold: Number(portfolioValue?.gold || 0),
    midcap: Number(portfolioValue?.midcap || 0),
  };

  const invested = {
    nifty: Number(safeHoldings.nifty.totalInvested || 0),
    gold: Number(safeHoldings.gold.totalInvested || 0),
    midcap: Number(safeHoldings.midcap.totalInvested || 0),
  };

  const profitLoss = {
    nifty: safePortfolioValue.nifty - invested.nifty,
    gold: safePortfolioValue.gold - invested.gold,
    midcap: safePortfolioValue.midcap - invested.midcap,
  };

  const totalInvested = invested.nifty + invested.gold + invested.midcap;
  const totalProfitLoss = profitLoss.nifty + profitLoss.gold + profitLoss.midcap;

  return {
    invested,
    profitLoss,
    totalInvested,
    totalProfitLoss,
  };
}

export function calculateAssetAllocation(portfolioValue) {
  const total = Number(portfolioValue.total || 0);

  if (total <= 0) {
    return {
      nifty: 0,
      gold: 0,
      midcap: 0,
    };
  }

  return {
    nifty: (portfolioValue.nifty / total) * 100,
    gold: (portfolioValue.gold / total) * 100,
    midcap: (portfolioValue.midcap / total) * 100,
  };
}