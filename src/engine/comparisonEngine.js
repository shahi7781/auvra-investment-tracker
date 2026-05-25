function getAmount(value) {
  if (value == null) return 0;

  if (typeof value === "number") return Number.isFinite(value) ? value : 0;

  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  if (typeof value === "object") {
    const amount = Number(value.amount ?? value.actual ?? value.value ?? 0);
    return Number.isFinite(amount) ? amount : 0;
  }

  return 0;
}

export function compareActualVsPlanned(planned = {}, actual = {}) {
  const plannedNifty = getAmount(planned.nifty);
  const plannedGold = getAmount(planned.gold);
  const plannedMidcap = getAmount(planned.midcap);

  const actualNifty = getAmount(actual.nifty);
  const actualGold = getAmount(actual.gold);
  const actualMidcap = getAmount(actual.midcap);

  const plannedTotal =
    getAmount(planned.total) || plannedNifty + plannedGold + plannedMidcap;

  const actualTotal =
    getAmount(actual.total) || actualNifty + actualGold + actualMidcap;

  return {
    nifty: calculateDifference(plannedNifty, actualNifty),
    gold: calculateDifference(plannedGold, actualGold),
    midcap: calculateDifference(plannedMidcap, actualMidcap),
    total: calculateDifference(plannedTotal, actualTotal),
  };
}

function calculateDifference(plannedAmount, actualAmount) {
  const planned = getAmount(plannedAmount);
  const actual = getAmount(actualAmount);
  const difference = actual - planned;

  let status = "On Track";

  if (difference < 0) status = "Shortfall";
  if (difference > 0) status = "Extra Invested";

  return {
    planned,
    actual,
    difference,
    status,
  };
}

export function generateMonthlySuggestion(comparison) {
  const suggestions = [];

  if (comparison.total.status === "Shortfall") {
    suggestions.push(
      "You invested less than planned this month. Try to cover the shortfall next month."
    );
  }

  if (comparison.total.status === "Extra Invested") {
    suggestions.push(
      "You invested more than planned this month. Good discipline, but keep allocation balanced."
    );
  }

  if (comparison.nifty.status === "Shortfall") {
    suggestions.push(
      "Nifty allocation is below plan. Consider increasing Nifty contribution."
    );
  }

  if (comparison.gold.status === "Extra Invested") {
    suggestions.push(
      "Gold allocation is higher than plan. Consider directing extra investment to Nifty or Mid-cap."
    );
  }

  if (comparison.midcap.status === "Shortfall") {
    suggestions.push(
      "Mid-cap allocation is below plan. Add it when your phase includes mid-cap."
    );
  }

  if (suggestions.length === 0) {
    suggestions.push("You are fully aligned with the monthly plan. Keep going.");
  }

  return suggestions;
}