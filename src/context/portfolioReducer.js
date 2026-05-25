export const initialPortfolioState = {
  selectedMonth: "",

  monthlyEntries: {},

  appSettings: null,

  actualInvestment: {
    niftyAmount: "",
    niftyNav: "",
    goldAmount: "",
    goldNav: "",
    midcapAmount: "",
    midcapNav: "",
    notes: "",
  },

  currentPrices: {
    nifty: "",
    gold: "",
    midcap: "",
  },
};

export function portfolioReducer(state, action) {
  switch (action.type) {
    case "SET_SELECTED_MONTH":
      return {
        ...state,
        selectedMonth: action.payload,
      };
    
    case "SET_MONTHLY_ENTRIES":
      return {
        ...state,
        monthlyEntries: action.payload,
      };
    
    case "SET_ACTUAL_INVESTMENT":
      return {
        ...state,
        actualInvestment: {
          ...state.actualInvestment,
          ...action.payload,
        },
      };

    case "RESET_ACTUAL_INVESTMENT":
      return {
        ...state,
        actualInvestment: initialPortfolioState.actualInvestment,
      };

    case "SET_CURRENT_PRICES":
      return {
        ...state,
        currentPrices: {
          ...state.currentPrices,
          ...action.payload,
        },
      };

      case "RESTORE_BACKUP":
        return {
          ...state,
          monthlyEntries: action.payload.monthlyEntries,
          currentPrices: action.payload.currentPrices,
          appSettings: action.payload.appSettings,
        };

      case "SET_APP_SETTINGS":
        return {
          ...state,
          appSettings: action.payload,
        };

    default:
      return state;
  }
}