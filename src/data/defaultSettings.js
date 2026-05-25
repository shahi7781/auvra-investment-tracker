import { DEFAULT_INVESTMENT_PLAN } from "./defaultPlan";

export const DEFAULT_APP_SETTINGS = {
  appName: "Investment Plan Engine",
  currency: "INR",

  goal: {
    name: "₹1 Crore Goal",
    targetAmount: 10000000,
    expectedAnnualReturn: 12,
  },

  investmentPlan: DEFAULT_INVESTMENT_PLAN,

  display: {
    showAdvancedAnalytics: true,
    compactMode: false,
  },
};