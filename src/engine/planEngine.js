import { DEFAULT_INVESTMENT_PLAN } from "../data/defaultPlan";

function getPlanPhases(plan) {
  if (Array.isArray(plan)) return plan;
  if (Array.isArray(plan?.phases)) return plan.phases;
  if (Array.isArray(DEFAULT_INVESTMENT_PLAN?.phases)) return DEFAULT_INVESTMENT_PLAN.phases;
  return [];
}

function getPhaseStartMonth(phase) {
  return phase?.from || phase?.startMonth || "";
}

function getPhaseEndMonth(phase) {
  return phase?.to || phase?.endMonth || getPhaseStartMonth(phase);
}

export function getPlanForMonth(plan = DEFAULT_INVESTMENT_PLAN, selectedMonth) {
  if (!selectedMonth) return null;

  const phases = getPlanPhases(plan);

  return (
    phases.find((phase) => {
      const from = getPhaseStartMonth(phase);
      const to = getPhaseEndMonth(phase);

      return from && selectedMonth >= from && selectedMonth <= to;
    }) || null
  );
}

export function calculatePlannedAllocation(phase) {
  if (!phase) {
    return {
      nifty: 0,
      gold: 0,
      midcap: 0,
      total: 0,
    };
  }

  const monthlySip = Number(phase.monthlySip || 0);
  const allocation = phase.allocation || {};

  return {
    nifty: (monthlySip * Number(allocation.nifty || 0)) / 100,
    gold: (monthlySip * Number(allocation.gold || 0)) / 100,
    midcap: (monthlySip * Number(allocation.midcap || 0)) / 100,
    total: monthlySip,
  };
}

export function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}
