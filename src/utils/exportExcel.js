import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export function exportPortfolioExcel({
  monthlyEntries,
  currentPrices,
  holdings,
  portfolioValue,
  portfolioPL,
  assetAllocation,
  goalProgress,
  portfolioIntelligence,
  appSettings,
}) {
  const workbook = XLSX.utils.book_new();

  const entries = Object.values(monthlyEntries).sort((a, b) =>
    a.month.localeCompare(b.month)
  );

  // =========================
  // 1. Portfolio Analytics
  // =========================

  const analyticsData = [
    ["Metric", "Value"],
    ["Goal Name", appSettings.goal.name],
    ["Target Amount", round(appSettings.goal.targetAmount)],
    ["Expected Annual Return %", round(appSettings.goal.expectedAnnualReturn)],
    ["Portfolio Value", round(portfolioValue.total)],
    ["Total Invested", round(portfolioPL.totalInvested)],
    ["Profit / Loss", round(portfolioPL.totalProfitLoss)],
    ["Goal Progress %", round(goalProgress)],
    [
      "SIP Discipline Score",
      round(portfolioIntelligence.sipDiscipline.score),
    ],
    ["Export Date", new Date().toLocaleString()],
  ];

  const analyticsSheet = XLSX.utils.aoa_to_sheet(analyticsData);

  applyBasicSheetFormatting(analyticsSheet, {
    range: "A1:B10",
    currencyCells: ["B3", "B5", "B6", "B7"],
    percentCells: ["B4", "B8"],
  });

  analyticsSheet["!cols"] = [{ wch: 30 }, { wch: 22 }];

  XLSX.utils.book_append_sheet(
    workbook,
    analyticsSheet,
    "Portfolio Analytics"
  );

  // =========================
  // 2. Holdings Summary
  // =========================

  const holdingsData = [
    [
      "Asset",
      "Invested",
      "Units",
      "Average Price",
      "Current Value",
      "Profit / Loss",
      "Allocation %",
    ],
    buildHoldingRow(
      "Nifty 50",
      holdings.nifty,
      portfolioValue.nifty,
      portfolioPL.profitLoss.nifty,
      assetAllocation.nifty
    ),
    buildHoldingRow(
      "Gold ETF",
      holdings.gold,
      portfolioValue.gold,
      portfolioPL.profitLoss.gold,
      assetAllocation.gold
    ),
    buildHoldingRow(
      "Mid-cap",
      holdings.midcap,
      portfolioValue.midcap,
      portfolioPL.profitLoss.midcap,
      assetAllocation.midcap
    ),
  ];

  const holdingsSheet = XLSX.utils.aoa_to_sheet(holdingsData);

  applyBasicSheetFormatting(holdingsSheet, {
    range: "A1:G4",
    currencyColumns: ["B", "D", "E", "F"],
    percentColumns: ["G"],
  });

  holdingsSheet["!cols"] = [
    { wch: 18 },
    { wch: 16 },
    { wch: 14 },
    { wch: 16 },
    { wch: 18 },
    { wch: 18 },
    { wch: 14 },
  ];

  XLSX.utils.book_append_sheet(
    workbook,
    holdingsSheet,
    "Holdings Summary"
  );

  // =========================
  // 3. Monthly Entries
  // =========================

  const monthlyData = [
    [
      "Month",
      "Phase",
      "Planned Nifty",
      "Planned Gold",
      "Planned Midcap",
      "Planned Total",
      "Actual Nifty",
      "Actual Gold",
      "Actual Midcap",
      "Nifty NAV",
      "Gold ETF Price",
      "Midcap NAV",
      "Nifty Units",
      "Gold Units",
      "Midcap Units",
      "Status",
      "Notes",
    ],
    ...entries.map((entry) => [
      entry.month,
      entry.phaseName,

      round(entry.planned.nifty),
      round(entry.planned.gold),
      round(entry.planned.midcap),
      round(entry.planned.total),

      round(entry.actual.nifty.amount),
      round(entry.actual.gold.amount),
      round(entry.actual.midcap.amount),

      round(entry.actual.nifty.nav),
      round(entry.actual.gold.nav),
      round(entry.actual.midcap.nav),

      round(entry.actual.nifty.units, 4),
      round(entry.actual.gold.units, 4),
      round(entry.actual.midcap.units, 4),

      entry.comparison?.total?.status || "",
      entry.notes || "",
    ]),
  ];

  const monthlySheet = XLSX.utils.aoa_to_sheet(monthlyData);

  applyBasicSheetFormatting(monthlySheet, {
    range: `A1:Q${monthlyData.length}`,
    currencyColumns: ["C", "D", "E", "F", "G", "H", "I", "J", "K", "L"],
  });

  monthlySheet["!cols"] = [
    { wch: 12 },
    { wch: 22 },
    { wch: 15 },
    { wch: 15 },
    { wch: 16 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 16 },
    { wch: 12 },
    { wch: 16 },
    { wch: 14 },
    { wch: 14 },
    { wch: 14 },
    { wch: 14 },
    { wch: 16 },
    { wch: 30 },
  ];

  XLSX.utils.book_append_sheet(
    workbook,
    monthlySheet,
    "Monthly Entries"
  );

  // =========================
  // 4. Current Prices
  // =========================

  const currentPriceData = [
    ["Nifty NAV", "Gold ETF Price", "Midcap NAV", "Updated At"],
    [
      round(currentPrices.nifty),
      round(currentPrices.gold),
      round(currentPrices.midcap),
      new Date().toLocaleString(),
    ],
  ];

  const priceSheet = XLSX.utils.aoa_to_sheet(currentPriceData);

  applyBasicSheetFormatting(priceSheet, {
    range: "A1:D2",
    currencyColumns: ["A", "B", "C"],
  });

  priceSheet["!cols"] = [
    { wch: 16 },
    { wch: 18 },
    { wch: 16 },
    { wch: 24 },
  ];

  XLSX.utils.book_append_sheet(workbook, priceSheet, "Current Prices");

  // =========================
  // Download File
  // =========================

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const blob = new Blob([excelBuffer], {
    type: "application/octet-stream",
  });

  saveAs(
    blob,
    `investment-portfolio-report-${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`
  );
}

function buildHoldingRow(asset, holding, currentValue, profitLoss, allocation) {
  return [
    asset,
    round(holding.totalInvested),
    round(holding.totalUnits, 4),
    round(holding.avgPrice),
    round(currentValue),
    round(profitLoss),
    round(allocation),
  ];
}

function round(value, decimals = 2) {
  return Number(Number(value || 0).toFixed(decimals));
}

function applyBasicSheetFormatting(
  sheet,
  {
    range,
    currencyColumns = [],
    currencyCells = [],
    percentColumns = [],
    percentCells = [],
  }
) {
  sheet["!autofilter"] = { ref: range };
  sheet["!freeze"] = { xSplit: 0, ySplit: 1 };

  const decodedRange = XLSX.utils.decode_range(range);

  for (let col = decodedRange.s.c; col <= decodedRange.e.c; col++) {
    const headerCell = XLSX.utils.encode_cell({
      r: 0,
      c: col,
    });

    if (sheet[headerCell]) {
      sheet[headerCell].s = {
        font: { bold: true },
        alignment: { horizontal: "center" },
      };
    }
  }

  for (let row = decodedRange.s.r + 1; row <= decodedRange.e.r; row++) {
    for (let col = decodedRange.s.c; col <= decodedRange.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({
        r: row,
        c: col,
      });

      const columnLetter = XLSX.utils.encode_col(col);

      if (!sheet[cellAddress]) continue;

      if (
        currencyColumns.includes(columnLetter) ||
        currencyCells.includes(cellAddress)
      ) {
        sheet[cellAddress].z = '₹#,##0.00';
      }

      if (
        percentColumns.includes(columnLetter) ||
        percentCells.includes(cellAddress)
      ) {
        sheet[cellAddress].z = '0.00"%"';
      }
    }
  }
}