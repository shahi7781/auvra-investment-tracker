export function calculateTotalActualInvested(monthlyEntries) {
  return Object.values(monthlyEntries).reduce((sum, entry) => {
    return (
      sum +
      Number(entry.actual?.nifty?.amount || 0) +
      Number(entry.actual?.gold?.amount || 0) +
      Number(entry.actual?.midcap?.amount || 0)
    );
  }, 0);
}

export function calculateTotalPlannedInvested(monthlyEntries) {
  return Object.values(monthlyEntries).reduce(
    (sum, entry) => sum + Number(entry.planned?.total || 0),
    0
  );
}

export function calculateGoalProgress(currentValue, targetAmount) {
  const value = Number(currentValue || 0);
  const target = Number(targetAmount || 0);

  if (!Number.isFinite(value) || !Number.isFinite(target) || target <= 0) {
    return 0;
  }

  return Math.min((value / target) * 100, 100);
}

export function calculateGoalGap(currentValue, targetAmount) {
  return Number(targetAmount || 0) - Number(currentValue || 0);
}

export function calculateProjectedFutureValue({
  monthlyInvestment,
  annualReturn,
  years,
}) {
  const monthlyRate = Number(annualReturn || 0) / 100 / 12;
  const totalMonths = Number(years || 0) * 12;
  const sip = Number(monthlyInvestment || 0);

  if (monthlyRate === 0) {
    return sip * totalMonths;
  }

  return sip * (((1 + monthlyRate) ** totalMonths - 1) / monthlyRate);
}