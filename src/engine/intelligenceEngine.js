import { compareActualVsPlanned } from "./comparisonEngine";
function getTotalActual(entry) {
  return (
    Number(entry.actual?.nifty?.amount || 0) +
    Number(entry.actual?.gold?.amount || 0) +
    Number(entry.actual?.midcap?.amount || 0)
  );
}

export function generateRebalancingAlerts({
  targetAllocation,
  actualAllocation,
  threshold = 5,
}) {
  const alerts = [];

  ["nifty", "gold", "midcap"].forEach((asset) => {
    const target = Number(targetAllocation?.[asset] || 0);
    const actual = Number(actualAllocation?.[asset] || 0);
    const drift = actual - target;

    if (drift > threshold) {
      alerts.push({
        asset,
        type: "over_allocated",
        message: `${formatAssetName(asset)} allocation is higher than target by ${drift.toFixed(
          2
        )}%. Consider reducing new allocation to this asset.`,
      });
    }

    if (drift < -threshold) {
      alerts.push({
        asset,
        type: "under_allocated",
        message: `${formatAssetName(asset)} allocation is lower than target by ${Math.abs(
          drift
        ).toFixed(2)}%. Consider increasing allocation to this asset.`,
      });
    }
  });

  if (alerts.length === 0) {
    alerts.push({
      asset: "portfolio",
      type: "balanced",
      message: "Your portfolio allocation is within the acceptable range.",
    });
  }

  return alerts;
}

export function calculateSipDisciplineScore(monthlyEntries) {
  const entries = Object.values(monthlyEntries || {});

  if (entries.length === 0) {
    return {
      score: 0,
      trackedMonths: 0,
      onTrackMonths: 0,
      shortfallMonths: 0,
      extraMonths: 0,
      message: "No monthly entries available yet.",
    };
  }

  let onTrackMonths = 0;
  let shortfallMonths = 0;
  let extraMonths = 0;

  entries.forEach((entry) => {
    let comparison = null;

    if (entry?.planned && entry?.actual) {
      comparison = compareActualVsPlanned(entry.planned, entry.actual);
    } else {
      comparison = entry?.comparison || null;
    }

    const status = comparison?.total?.status;

    if (status === "On Track") onTrackMonths += 1;
    if (status === "Shortfall") shortfallMonths += 1;
    if (status === "Extra Invested") extraMonths += 1;
  });

  const trackedMonths = entries.length;

  const score =
    trackedMonths > 0
      ? (onTrackMonths * 100 + extraMonths * 90 + shortfallMonths * 50) /
        trackedMonths
      : 0;

  let message = "Good consistency. Keep following the plan.";

  if (score >= 90) {
    message = "Excellent SIP discipline. You are strongly following the plan.";
  } else if (score >= 75) {
    message = "Good SIP discipline. Minor improvements can make it stronger.";
  } else if (score >= 50) {
    message =
      "Average SIP discipline. Try to reduce shortfall months going forward.";
  } else {
    message =
      "Low SIP discipline. Focus on investing the planned monthly amount consistently.";
  }

  return {
    score,
    trackedMonths,
    onTrackMonths,
    shortfallMonths,
    extraMonths,
    message,
  };
}

export function forecastGoalAchievement({
  currentValue,
  monthlyInvestment,
  annualReturn,
  targetAmount,
  maxYears = 40,
}) {
  const target = Number(targetAmount || 0);
  const current = Number(currentValue || 0);
  const sip = Number(monthlyInvestment || 0);
  const monthlyRate = Number(annualReturn || 0) / 100 / 12;

  if (target <= 0) {
    return {
      canReach: false,
      months: null,
      years: null,
      message: "Target amount is not set.",
    };
  }

  if (current >= target) {
    return {
      canReach: true,
      months: 0,
      years: 0,
      message: "Goal already achieved.",
    };
  }

  if (sip <= 0 && monthlyRate <= 0) {
    return {
      canReach: false,
      months: null,
      years: null,
      message:
        "Goal cannot be forecast because monthly investment and return are zero.",
    };
  }

  let value = current;
  const maxMonths = maxYears * 12;

  for (let month = 1; month <= maxMonths; month += 1) {
    value = value * (1 + monthlyRate) + sip;

    if (value >= target) {
      return {
        canReach: true,
        months: month,
        years: month / 12,
        message: `At the current SIP and expected return, you may reach the goal in approximately ${formatYears(
          month / 12
        )}.`,
      };
    }
  }

  return {
    canReach: false,
    months: null,
    years: null,
    message:
      "Goal may not be reached within the forecast period. Consider increasing SIP or extending the timeline.",
  };
}

export function detectPortfolioRisks({
  actualAllocation,
  portfolioGrowth,
  sipScore,
}) {
  const risks = [];

  if (Number(actualAllocation.gold || 0) > 35) {
    risks.push({
      type: "gold_heavy",
      message:
        "Portfolio is becoming gold-heavy. This may reduce long-term growth potential.",
    });
  }

  if (Number(actualAllocation.midcap || 0) > 30) {
    risks.push({
      type: "midcap_heavy",
      message:
        "Mid-cap allocation is high. This may increase volatility during market corrections.",
    });
  }

  if (Number(actualAllocation.nifty || 0) < 40) {
    risks.push({
      type: "low_core_equity",
      message:
        "Nifty allocation is low. Core equity exposure may be insufficient for long-term wealth creation.",
    });
  }

  if (Number(portfolioGrowth?.growthPercentage || 0) < -10) {
    risks.push({
      type: "drawdown",
      message:
        "Portfolio is down more than 10%. Review calmly, but avoid panic selling if your plan is long term.",
    });
  }

  if (Number(sipScore?.score || 0) < 60) {
    risks.push({
      type: "discipline_risk",
      message:
        "SIP discipline is weak. Missed or shortfall months can delay your goal significantly.",
    });
  }

  if (risks.length === 0) {
    risks.push({
      type: "healthy",
      message:
        "No major portfolio risks detected based on current data.",
    });
  }

  return risks;
}

export function generateSmartMonthlySuggestions({
  selectedMonth,
  activePhase,
  comparison,
  actualAllocation,
  targetAllocation,
  monthlyEntries,
}) {
  const suggestions = [];

  if (!activePhase) {
    return [
      {
        type: "no_plan",
        message:
          "No plan is available for this selected month. Add or extend your investment plan.",
      },
    ];
  }

  const currentEntry = monthlyEntries?.[selectedMonth];

  if (!currentEntry) {
    return [
      {
        type: "entry_missing",
        message:
          "No saved entry found for this month. Save the monthly investment entry to keep tracking accurate.",
      },
    ];
  }

  if (comparison.total.status === "Shortfall") {
    suggestions.push({
      type: "monthly_shortfall",
      message:
        "You invested less than the planned monthly SIP. Try to cover the shortfall in the next month.",
    });
  }

  if (comparison.total.status === "Extra Invested") {
    suggestions.push({
      type: "extra_invested",
      message:
        "You invested more than planned. Good job, but make sure the extra amount supports your target allocation.",
    });
  }

  ["nifty", "gold", "midcap"].forEach((asset) => {
    const assetComparison = comparison[asset];

    if (assetComparison?.status === "Shortfall") {
      suggestions.push({
        type: `${asset}_shortfall`,
        message: `${formatAssetName(
          asset
        )} is below this month’s planned amount. Consider increasing it in the next contribution.`,
      });
    }

    if (assetComparison?.status === "Extra Invested") {
      suggestions.push({
        type: `${asset}_extra`,
        message: `${formatAssetName(
          asset
        )} is above this month’s planned amount. Avoid over-concentrating unless intentional.`,
      });
    }
  });

  ["nifty", "gold", "midcap"].forEach((asset) => {
    const actual = Number(actualAllocation?.[asset] || 0);
    const target = Number(targetAllocation?.[asset] || 0);

    if (actual < target - 5) {
      suggestions.push({
        type: `${asset}_allocation_low`,
        message: `${formatAssetName(
          asset
        )} allocation is below target. Direct new investments toward this asset.`,
      });
    }

    if (actual > target + 5) {
      suggestions.push({
        type: `${asset}_allocation_high`,
        message: `${formatAssetName(
          asset
        )} allocation is above target. Reduce new investments here temporarily.`,
      });
    }
  });

  if (suggestions.length === 0) {
    suggestions.push({
      type: "on_track",
      message:
        "You are aligned with the plan this month. Continue the same discipline.",
    });
  }

  return suggestions;
}

export function buildPortfolioIntelligence({
  selectedMonth,
  activePhase,
  comparison,
  actualAllocation,
  portfolioGrowth,
  monthlyEntries,
  currentPortfolioValue,
  targetAmount,
  expectedAnnualReturn,
}) {
  const targetAllocation = activePhase?.allocation || {
    nifty: 0,
    gold: 0,
    midcap: 0,
  };

  const rebalancingAlerts = generateRebalancingAlerts({
    targetAllocation,
    actualAllocation,
  });

  const sipDiscipline = calculateSipDisciplineScore(monthlyEntries);

  const forecast = forecastGoalAchievement({
    currentValue: currentPortfolioValue,
    monthlyInvestment: activePhase?.monthlySip || 0,
    annualReturn: expectedAnnualReturn,
    targetAmount,
  });

  const risks = detectPortfolioRisks({
    actualAllocation,
    portfolioGrowth,
    sipScore: sipDiscipline,
  });

  const smartSuggestions = generateSmartMonthlySuggestions({
    selectedMonth,
    activePhase,
    comparison,
    actualAllocation,
    targetAllocation,
    monthlyEntries,
  });

  return {
    rebalancingAlerts,
    sipDiscipline,
    forecast,
    risks,
    smartSuggestions,
  };
}

function formatAssetName(asset) {
  const names = {
    nifty: "Nifty 50",
    gold: "Gold ETF",
    midcap: "Mid-cap",
    portfolio: "Portfolio",
  };

  return names[asset] || asset;
}

function formatYears(years) {
  const fullYears = Math.floor(years);
  const months = Math.round((years - fullYears) * 12);

  if (fullYears === 0) return `${months} months`;
  if (months === 0) return `${fullYears} years`;

  return `${fullYears} years and ${months} months`;
}