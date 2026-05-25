export const DEFAULT_INVESTMENT_PLAN = {
  goal: {
    name: "₹1 Crore Goal",
    targetAmount: 10000000,
    startMonth: "2026-05",
    expectedAnnualReturn: 12,
  },

  assets: [
    {
      key: "nifty",
      name: "Nifty 50 Index Fund",
    },
    {
      key: "gold",
      name: "Gold ETF",
    },
    {
      key: "midcap",
      name: "Mid-cap Fund",
    },
  ],

  phases: [
    {
      name: "Foundation Month",
      from: "2026-05",
      to: "2026-05",
      monthlySip: 10000,
      allocation: {
        nifty: 0,
        gold: 100,
        midcap: 0,
      },
    },
    {
      name: "Foundation Phase",
      from: "2026-06",
      to: "2026-08",
      monthlySip: 10000,
      allocation: {
        nifty: 60,
        gold: 40,
        midcap: 0,
      },
    },
    {
      name: "Growth Phase",
      from: "2026-09",
      to: "2027-04",
      monthlySip: 12000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 1",
      from: "2027-05",
      to: "2028-04",
      monthlySip: 15000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 2",
      from: "2028-05",
      to: "2029-04",
      monthlySip: 18000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 3",
      from: "2029-05",
      to: "2030-04",
      monthlySip: 22000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 4",
      from: "2030-05",
      to: "2031-04",
      monthlySip: 26000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 5",
      from: "2031-05",
      to: "2032-04",
      monthlySip: 30000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 6",
      from: "2032-05",
      to: "2033-04",
      monthlySip: 35000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 7",
      from: "2033-05",
      to: "2034-04",
      monthlySip: 40000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 8",
      from: "2034-05",
      to: "2035-04",
      monthlySip: 45000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
    {
      name: "Compounding Year 9",
      from: "2035-05",
      to: "2036-04",
      monthlySip: 50000,
      allocation: {
        nifty: 60,
        gold: 25,
        midcap: 15,
      },
    },
  ],
};