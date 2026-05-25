function getActualTotal(entry) {
  return (
    Number(entry.actual?.nifty?.amount || 0) +
    Number(entry.actual?.gold?.amount || 0) +
    Number(entry.actual?.midcap?.amount || 0)
  );
}

export function calculateMonthlyTimeline(
  monthlyEntries,
  portfolioValue
) {
  const months = Object.keys(monthlyEntries).sort();

  let cumulativeInvested = 0;

  return months.map((month) => {
    const entry = monthlyEntries[month];

    const invested = getActualTotal(entry);

    cumulativeInvested += invested;

    return {
      month,
      invested,
      cumulativeInvested,
      portfolioValue: Number(portfolioValue?.total || 0),
      status: entry.comparison?.total?.status || "Unknown",
    };
  });
}

export function calculateInvestmentConsistency(monthlyEntries) {
  const totalMonths = Object.keys(monthlyEntries).length;

  if (totalMonths === 0) {
    return {
      totalMonths: 0,
      investedMonths: 0,
      consistency: 0,
    };
  }

  const investedMonths = Object.values(monthlyEntries).filter(
    (entry) => getActualTotal(entry) > 0
  ).length;

  return {
    totalMonths,
    investedMonths,
    consistency: (investedMonths / totalMonths) * 100,
  };
}

export function calculatePlanAdherence(monthlyEntries) {
  let totalPlanned = 0;
  let totalActual = 0;

  Object.values(monthlyEntries).forEach((entry) => {
    totalPlanned += Number(entry.planned?.total || 0);
    totalActual += getActualTotal(entry);
  });

  if (totalPlanned <= 0) {
    return {
      totalPlanned: 0,
      totalActual: 0,
      adherence: 0,
    };
  }

  return {
    totalPlanned,
    totalActual,
    adherence: (totalActual / totalPlanned) * 100,
  };
}

export function calculateAllocationDrift(
  targetAllocation,
  actualAllocation
) {
  return {
    nifty:
      Number(actualAllocation.nifty || 0) -
      Number(targetAllocation.nifty || 0),

    gold:
      Number(actualAllocation.gold || 0) -
      Number(targetAllocation.gold || 0),

    midcap:
      Number(actualAllocation.midcap || 0) -
      Number(targetAllocation.midcap || 0),
  };
}

export function calculatePortfolioGrowth(portfolioPL) {
  const invested = Number(portfolioPL.totalInvested || 0);

  if (invested <= 0) {
    return {
      growthPercentage: 0,
    };
  }

  return {
    growthPercentage:
      (Number(portfolioPL.totalProfitLoss || 0) / invested) * 100,
  };
}