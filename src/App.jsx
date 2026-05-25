import { colors, layout, radius, typography, ui } from "./styles/theme";
import { useEffect, useReducer, useState } from "react";
import { DEFAULT_INVESTMENT_PLAN } from "./data/defaultPlan";
import DashboardCharts from "./components/DashboardCharts";
import { buildPortfolioIntelligence } from "./engine/intelligenceEngine";
import PortfolioIntelligence from "./components/PortfolioIntelligence";
import PortfolioAnalytics from "./components/PortfolioAnalytics";
import PortfolioHoldingsTable from "./components/PortfolioHoldingsTable";
import PlannedVsActualTable from "./components/PlannedVsActualTable";
import SavedEntriesTable from "./components/SavedEntriesTable";
import ActualInvestmentForm from "./components/ActualInvestmentForm";
import CurrentMarketPrices from "./components/CurrentMarketPrices";
import GoalSummary from "./components/GoalSummary";
import { PortfolioProvider } from "./context/PortfolioContext";
import SmartSuggestions from "./components/SmartSuggestions";
import BackupRestore from "./components/BackupRestore";
import { DEFAULT_APP_SETTINGS } from "./data/defaultSettings";
import AppSettingsPanel from "./components/AppSettingsPanel";
import MonthSelector from "./components/MonthSelector";
import { useToast } from "./context/ToastContext";
import BottomNav from "./components/BottomNav";
import ConfirmModal from "./components/ConfirmModal";
import AppHero from "./components/AppHero";
import {
  initialPortfolioState,
  portfolioReducer,
} from "./context/portfolioReducer";
import {
  getPlanForMonth,
  calculatePlannedAllocation,
} from "./engine/planEngine";
import {
  compareActualVsPlanned,
  generateMonthlySuggestion,
} from "./engine/comparisonEngine";
import {
  calculateTotalActualInvested,
  calculateTotalPlannedInvested,
  calculateGoalProgress,
  calculateGoalGap,
  calculateProjectedFutureValue,
} from "./engine/goalEngine";
import {
  calculateUnits,
  calculatePortfolioHoldings,
  calculatePortfolioValue,
  calculateProfitLoss,
  calculateAssetAllocation,
} from "./engine/portfolioEngine";
import {
  calculateMonthlyTimeline,
  calculateInvestmentConsistency,
  calculatePlanAdherence,
  calculateAllocationDrift,
  calculatePortfolioGrowth,
} from "./engine/analyticsEngine";
import {
  loadMonthlyEntries,
  saveMonthlyEntries,
  loadCurrentPrices,
  saveCurrentPrices,
  loadAppSettings,
  saveAppSettings,
  getEntryForMonth,
  saveEntryForMonth,
  deleteEntryForMonth,
} from "./storage/localStorageService";
import { useIsMobile } from "./hooks/useIsMobile";

function getInvestmentPlanPhases(investmentPlan) {
  if (Array.isArray(investmentPlan)) return investmentPlan;
  if (Array.isArray(investmentPlan?.phases)) return investmentPlan.phases;
  if (Array.isArray(DEFAULT_INVESTMENT_PLAN?.phases)) return DEFAULT_INVESTMENT_PLAN.phases;
  return [];
}

function getPhaseStartMonth(phase) {
  return phase?.from || phase?.startMonth || "";
}

function getNextPendingMonth(monthlyEntries = {}, investmentPlan = DEFAULT_INVESTMENT_PLAN) {
  const savedMonths = Object.keys(monthlyEntries || {}).sort();

  if (savedMonths.length === 0) {
    const sortedPlan = getInvestmentPlanPhases(investmentPlan)
      .filter((phase) => getPhaseStartMonth(phase))
      .sort((a, b) => getPhaseStartMonth(a).localeCompare(getPhaseStartMonth(b)));

    return getPhaseStartMonth(sortedPlan[0]) || "2026-05";
  }

  const latestMonth = savedMonths[savedMonths.length - 1];
  const [year, month] = latestMonth.split("-").map(Number);

  const nextDate = new Date(year, month, 1);

  const nextYear = nextDate.getFullYear();
  const nextMonth = String(nextDate.getMonth() + 1).padStart(2, "0");

  return `${nextYear}-${nextMonth}`;
}

function App() {
  const { showToast } = useToast();
  const isMobile = useIsMobile();
  const [activeAppTab, setActiveAppTab] = useState("dashboard");
  const isDashboardTab = activeAppTab === "dashboard";
  const isInvestTab = activeAppTab === "invest";
  const isPlanTab = activeAppTab === "plan";
  const isToolsTab = activeAppTab === "tools";
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [portfolioState, portfolioDispatch] = useReducer(
    portfolioReducer,
    initialPortfolioState,
    (initialState) => {
      const savedEntries = loadMonthlyEntries();
      const savedSettings = loadAppSettings(DEFAULT_APP_SETTINGS);

      return {
        ...initialState,
        monthlyEntries: savedEntries,
        currentPrices: loadCurrentPrices(),
        appSettings: savedSettings,
        selectedMonth: getNextPendingMonth(
          savedEntries,
          savedSettings.investmentPlan
        ),
      };
    }
  );

  const selectedMonth = portfolioState.selectedMonth;

  const setSelectedMonth = (month) => {
    portfolioDispatch({
      type: "SET_SELECTED_MONTH",
      payload: month,
    });
  };

  const currentPrices = portfolioState.currentPrices;

  const setCurrentPrices = (prices) => {
    portfolioDispatch({
      type: "SET_CURRENT_PRICES",
      payload: prices,
    });
  };

  const actualInvestment = portfolioState.actualInvestment;

  const setActualInvestment = (investment) => {
    portfolioDispatch({
      type: "SET_ACTUAL_INVESTMENT",
      payload: investment,
    });
  };

  const resetActualInvestment = () => {
    portfolioDispatch({
      type: "RESET_ACTUAL_INVESTMENT",
    });
  };

  const monthlyEntries = portfolioState.monthlyEntries;

  const setMonthlyEntries = (entries) => {
    portfolioDispatch({
      type: "SET_MONTHLY_ENTRIES",
      payload: entries,
    });
  };

  const appSettings = portfolioState.appSettings || DEFAULT_APP_SETTINGS;

  const setAppSettings = (settings) => {
    portfolioDispatch({
      type: "SET_APP_SETTINGS",
      payload: settings,
    });
  };

  useEffect(() => {
    saveMonthlyEntries(monthlyEntries);
  }, [monthlyEntries]);

  useEffect(() => {
    saveCurrentPrices(currentPrices);
  }, [currentPrices]);

  useEffect(() => {
    saveAppSettings(appSettings);
  }, [appSettings]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [activeAppTab]);

  useEffect(() => {
    const savedEntry = getEntryForMonth(monthlyEntries, selectedMonth);

    if (savedEntry) {
      setActualInvestment({
        niftyAmount: savedEntry.actual.nifty.amount,
        niftyNav: savedEntry.actual.nifty.nav,
        goldAmount: savedEntry.actual.gold.amount,
        goldNav: savedEntry.actual.gold.nav,
        midcapAmount: savedEntry.actual.midcap.amount,
        midcapNav: savedEntry.actual.midcap.nav,
        notes: savedEntry.notes || "",
      });
    } else {
      setActualInvestment({
        niftyAmount: "",
        niftyNav: "",
        goldAmount: "",
        goldNav: "",
        midcapAmount: "",
        midcapNav: "",
        notes: "",
      });
    }
  }, [selectedMonth, monthlyEntries]);

  const activePhase = getPlanForMonth(appSettings.investmentPlan, selectedMonth);
  const plannedAllocation = calculatePlannedAllocation(activePhase);

  const actualData = {
    nifty: {
      amount: Number(actualInvestment.niftyAmount || 0),
      nav: Number(actualInvestment.niftyNav || 0),
      units: calculateUnits(
        actualInvestment.niftyAmount,
        actualInvestment.niftyNav
      ),
    },
    gold: {
      amount: Number(actualInvestment.goldAmount || 0),
      nav: Number(actualInvestment.goldNav || 0),
      units: calculateUnits(
        actualInvestment.goldAmount,
        actualInvestment.goldNav
      ),
    },
    midcap: {
      amount: Number(actualInvestment.midcapAmount || 0),
      nav: Number(actualInvestment.midcapNav || 0),
      units: calculateUnits(
        actualInvestment.midcapAmount,
        actualInvestment.midcapNav
      ),
    },
  };

  const actualAmountData = {
    nifty: actualData.nifty.amount,
    gold: actualData.gold.amount,
    midcap: actualData.midcap.amount,
    total:
      actualData.nifty.amount +
      actualData.gold.amount +
      actualData.midcap.amount,
  };

  const comparison = compareActualVsPlanned(plannedAllocation, actualAmountData);
  const suggestions = generateMonthlySuggestion(comparison);
const totalActualInvested = calculateTotalActualInvested(monthlyEntries);
const totalPlannedInvested = calculateTotalPlannedInvested(monthlyEntries);

const holdings = calculatePortfolioHoldings(monthlyEntries);

const portfolioValue = calculatePortfolioValue(holdings, currentPrices);

const portfolioPL = calculateProfitLoss(holdings, portfolioValue);

const assetAllocation = calculateAssetAllocation(portfolioValue);

const goalProgress = calculateGoalProgress(
  portfolioValue.total,
  appSettings.goal.targetAmount
);

const goalGap = calculateGoalGap(
  portfolioValue.total,
  appSettings.goal.targetAmount
);

const projected10YearValue = calculateProjectedFutureValue({
  monthlyInvestment: activePhase ? activePhase.monthlySip : 0,
  annualReturn: appSettings.goal.expectedAnnualReturn,
  years: 10,
});

const monthlyTimeline = calculateMonthlyTimeline(
  monthlyEntries,
  portfolioValue
);

const consistencyData = calculateInvestmentConsistency(
  monthlyEntries
);

const adherenceData = calculatePlanAdherence(
  monthlyEntries
);

const allocationDrift = calculateAllocationDrift(
  activePhase ? activePhase.allocation : {},
  assetAllocation
);

const portfolioGrowth = calculatePortfolioGrowth(
  portfolioPL
);

const portfolioIntelligence = buildPortfolioIntelligence({
  selectedMonth,
  activePhase,
  comparison,
  actualAllocation: assetAllocation,
  portfolioGrowth,
  monthlyEntries,
  currentPortfolioValue: portfolioValue.total,
  targetAmount: appSettings.goal.targetAmount,
  expectedAnnualReturn: appSettings.goal.expectedAnnualReturn,
});

  const handleActualChange = (e) => {
    setActualInvestment({
      ...actualInvestment,
      [e.target.name]: e.target.value,
    });
  };

  const handleCurrentPriceChange = (e) => {
    setCurrentPrices({
      ...currentPrices,
      [e.target.name]: e.target.value,
      updatedAt: new Date().toISOString(),
    });
  };

  const validateMonthlyEntry = () => {
    if (!activePhase) {
      return "No investment plan is available for this month. Please set the plan phase before saving.";
    }

    const assets = [
      {
        name: "Nifty 50",
        amount: actualInvestment.niftyAmount,
        nav: actualInvestment.niftyNav,
      },
      {
        name: "Gold ETF",
        amount: actualInvestment.goldAmount,
        nav: actualInvestment.goldNav,
      },
      {
        name: "Mid-cap",
        amount: actualInvestment.midcapAmount,
        nav: actualInvestment.midcapNav,
      },
    ];

    const hasAnyInvestment = assets.some(
      (asset) => Number(asset.amount || 0) > 0
    );

    if (!hasAnyInvestment) {
      return "Please enter at least one investment amount before saving.";
    }

    for (const asset of assets) {
      const amount = Number(asset.amount || 0);
      const nav = Number(asset.nav || 0);

      if (!Number.isFinite(amount) || !Number.isFinite(nav)) {
        return `${asset.name} amount/NAV must be a valid number.`;
      }

      if (amount < 0 || nav < 0) {
        return `${asset.name} amount/NAV cannot be negative.`;
      }

      if (amount > 0 && nav <= 0) {
        return `Please enter ${asset.name} purchase NAV/price.`;
      }

      if (nav > 0 && amount <= 0) {
        return `Please enter ${asset.name} investment amount.`;
      }
    }

    return "";
  };

  const handleSaveEntry = () => {
    const validationError = validateMonthlyEntry();

    if (validationError) {
      showToast(validationError, "error");
      return;
    }  

    const entry = {
      month: selectedMonth,
      phaseName: activePhase ? activePhase.name : "No Phase",
      planned: plannedAllocation,
      actual: actualData,
      comparison,
      notes: actualInvestment.notes,
      savedAt: new Date().toISOString(),
    };

    const updatedEntries = saveEntryForMonth(
      monthlyEntries,
      selectedMonth,
      entry
    );

    setMonthlyEntries(updatedEntries);
    showToast("Monthly entry saved successfully.");
  };

  const handleDeleteEntry = () => {
    setDeleteModalOpen(true);
  };

  const confirmDeleteEntry = () => {
    const updatedEntries = deleteEntryForMonth(
      monthlyEntries,
      selectedMonth
    );

    setMonthlyEntries(updatedEntries);

    resetActualInvestment();

    setDeleteModalOpen(false);

    showToast("Monthly entry deleted successfully.");
  };

  const savedEntryExists = Boolean(
    getEntryForMonth(monthlyEntries, selectedMonth)
  );

  const appOuterStyle = {
    ...ui.page(isMobile),
    paddingBottom: isMobile
      ? "calc(88px + env(safe-area-inset-bottom))"
      : "96px",
  };
  const appShellStyle = ui.shell(isMobile);
  const sectionStyle = ui.section(isMobile);
  const tableHeaderStyle = ui.tableHeader();
  const tableCellStyle = ui.tableCell();

  return (
    <PortfolioProvider
      value={{
        portfolioState,
        portfolioDispatch,

        appSettings,
        setAppSettings,
        
        selectedMonth,
        setSelectedMonth,

        currentPrices,
        setCurrentPrices,

        totalPlannedInvested,
        totalActualInvested,

        actualInvestment,
        setActualInvestment,

        monthlyEntries,
        setMonthlyEntries,

        activePhase,
        plannedAllocation,
        comparison,

        holdings,
        portfolioValue,
        portfolioTotalValue: portfolioValue.total,
        portfolioPL,
        assetAllocation,

        portfolioIntelligence,

        consistencyData,
        adherenceData,
        portfolioGrowth,

        allocationDrift,

        goalProgress,
        goalGap,
        projected10YearValue,
      }}
    >
      <div className="app-page" style={appOuterStyle}>
        <div className="app-shell" style={appShellStyle}>

      <AppHero
        portfolioValue={portfolioValue.total}
        totalInvested={portfolioPL.totalInvested}
        portfolioPL={portfolioPL.totalProfitLoss}
        goalProgress={goalProgress}
        sipScore={portfolioIntelligence.sipDiscipline.score.toFixed(0)}
        currentPhase={activePhase?.name}
      />

      {isDashboardTab && (
        <div style={dashboardStackStyle}>
          <DashboardCharts
            portfolioValue={portfolioValue}
            portfolioPL={portfolioPL}
            assetAllocation={assetAllocation}
            monthlyTimeline={monthlyTimeline}
            goalProgress={goalProgress}
            goalName={appSettings.goal.name}
          />

          <GoalSummary />

          <PortfolioHoldingsTable
            sectionStyle={sectionStyle}
            tableHeaderStyle={tableHeaderStyle}
            tableCellStyle={tableCellStyle}
          />

          <PortfolioIntelligence sectionStyle={sectionStyle} />

          <PortfolioAnalytics
            sectionStyle={sectionStyle}
            tableHeaderStyle={tableHeaderStyle}
            tableCellStyle={tableCellStyle}
          />
        </div>
      )}

      {isInvestTab && (
        <>
          <div
            style={{
              ...sectionStyle,
              padding: isMobile ? "14px 18px" : "18px 22px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "8px",
              }}
            >
              <div style={{ ...ui.sectionHeaderBlock(), marginBottom: "0px" }}>
                <h2 style={ui.sectionTitle()}>Monthly Control Panel</h2>
                <p style={ui.sectionSubtitle()}>
                  Select a month to view plan, actuals, and tracking status.
                </p>
              </div>

              <MonthSelector
                selectedMonth={selectedMonth}
                setSelectedMonth={setSelectedMonth}
              />

              {savedEntryExists && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "5px 10px",
                    borderRadius: "999px",
                    background: "rgba(34, 197, 94, 0.12)",
                    color: colors.green,
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.2px",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  ✓ Saved on{" "}
                  {new Date(
                    getEntryForMonth(monthlyEntries, selectedMonth)?.savedAt
                  ).toLocaleString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              )}
            </div>
          </div>

          <ActualInvestmentForm
            actualInvestment={actualInvestment}
            handleActualChange={handleActualChange}
            handleSaveEntry={handleSaveEntry}
            handleDeleteEntry={handleDeleteEntry}
            savedEntryExists={savedEntryExists}
            primaryButtonStyle={primaryButtonStyle}
            dangerButtonStyle={dangerButtonStyle}
            sectionStyle={sectionStyle}
          />

          <CurrentMarketPrices
            currentPrices={currentPrices}
            handleCurrentPriceChange={handleCurrentPriceChange}
            sectionStyle={sectionStyle}
          />

          <PlannedVsActualTable
            comparison={comparison}
            selectedMonth={selectedMonth}
            sectionStyle={sectionStyle}
            tableHeaderStyle={tableHeaderStyle}
            tableCellStyle={tableCellStyle}
          />

          <SmartSuggestions
            suggestions={suggestions}
            sectionStyle={sectionStyle}
          />

          <SavedEntriesTable
            monthlyEntries={monthlyEntries}
            sectionStyle={sectionStyle}
            tableHeaderStyle={tableHeaderStyle}
            tableCellStyle={tableCellStyle}
            formatMonth={formatMonth}
          />
        </>
      )}

      {isPlanTab && (
        <>
          <AppSettingsPanel sectionStyle={sectionStyle} />
        </>
      )}

      {isToolsTab && (
        <>
          <BackupRestore sectionStyle={sectionStyle} />
        </>
      )}

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Monthly Entry?"
        message={`This will permanently delete the saved entry for ${formatMonth(
          selectedMonth
        )}.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteEntry}
        onCancel={() => setDeleteModalOpen(false)}
      />

      <BottomNav
        activeTab={activeAppTab}
        setActiveTab={setActiveAppTab}
      />
      
      </div>
    </div>
  </PortfolioProvider>
  );
}

function formatMonth(monthString) {
  if (!monthString) return "";

  const [year, month] = monthString.split("-");

  const date = new Date(year, month - 1);

  return date.toLocaleString("default", {
    month: "short",
    year: "numeric",
  });
}

const dashboardStackStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "100%",
  maxWidth: "100%",
  minWidth: 0,
  overflow: "hidden",
  marginTop: "-2px",
};

const primaryButtonStyle = {
  marginTop: "18px",
  padding: "13px 18px",
  border: "none",
  borderRadius: radius.md,
  background: colors.blue,
  color: "white",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: typography.body,
  transition: "0.2s ease",
  width: "100%",
};

const dangerButtonStyle = {
  marginTop: "12px",
  padding: "13px 18px",
  border: "none",
  borderRadius: radius.md,
  background: colors.red,
  color: "white",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: typography.body,
  transition: "0.2s ease",
  width: "100%",
};

export default App;