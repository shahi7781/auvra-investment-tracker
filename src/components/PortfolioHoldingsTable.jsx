import React from "react";
import { ui, colors } from "../styles/theme";
import { usePortfolio } from "../context/PortfolioContext";
import { useIsMobile } from "../hooks/useIsMobile";
import SwipeCarousel from "./SwipeCarousel";

const formatCurrency = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));
const formatNumber = (value, digits = 2) => Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: digits });

const assetLabels = {
  nifty: "Nifty 50",
  gold: "Gold ETF",
  midcap: "Mid-cap",
};

export default function PortfolioHoldingsTable({ sectionStyle, tableHeaderStyle, tableCellStyle }) {
  const { holdings, portfolioValue, portfolioPL } = usePortfolio();
  const isMobile = useIsMobile();

  const rows = Object.entries(holdings || {})
    .filter(([, h]) => Boolean(h))
    .map(([assetKey, assetData]) => ({
      assetKey,
      asset: assetLabels[assetKey] || assetKey,
      totalInvested: assetData.totalInvested,
      totalUnits: assetData.totalUnits,
      avgPrice: assetData.avgPrice,
      currentValue: Number(portfolioValue?.[assetKey] || 0),
      gainLoss: Number(portfolioPL?.profitLoss?.[assetKey] || 0),
    }));

  return (
    <section style={sectionStyle || ui.section()}>
      <div style={sectionHeaderStyle}>
        <h2 style={sectionTitleStyle}>Portfolio Holdings</h2>
        <p style={sectionSubtitleStyle}>
          Current value, units, average price, and gain/loss.
        </p>
      </div>

      {isMobile ? (
        <SwipeCarousel
          items={rows.map((row) => (
            <article key={row.assetKey} className="mobile-row-card" style={holdingCardStyle}>
              <div className="mobile-row-title" style={holdingHeaderStyle}>
                <div style={holdingAssetStyle}>{row.asset}</div>
                <div style={holdingCurrentValueStyle}>{formatCurrency(row.currentValue)}</div>
              </div>

              <div style={holdingRowGridStyle}>
                <div>
                  <div className="mobile-row-label">Invested</div>
                  <div className="mobile-row-value">{formatCurrency(row.totalInvested)}</div>
                </div>
                <div>
                  <div className="mobile-row-label">Units</div>
                  <div className="mobile-row-value">{formatNumber(row.totalUnits, 4)}</div>
                </div>
                <div>
                  <div className="mobile-row-label">Avg Price</div>
                  <div className="mobile-row-value">{formatCurrency(row.avgPrice)}</div>
                </div>
                <div>
                  <div className="mobile-row-label">Gain / Loss</div>
                  <div className="mobile-row-value" style={{ color: row.gainLoss >= 0 ? colors.green : colors.red }}>
                    {formatCurrency(row.gainLoss)}
                  </div>
                </div>
              </div>
            </article>
          ))}
        />
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Asset", "Invested", "Units", "Avg Price", "Current", "Gain/Loss"].map((h) => (
                  <th key={h} style={tableHeaderStyle || ui.tableHeader()}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.assetKey}>
                  <td style={tableCellStyle || ui.tableCell()}>{row.asset}</td>
                  <td style={tableCellStyle || ui.tableCell()}>{formatCurrency(row.totalInvested)}</td>
                  <td style={tableCellStyle || ui.tableCell()}>{formatNumber(row.totalUnits, 4)}</td>
                  <td style={tableCellStyle || ui.tableCell()}>{formatCurrency(row.avgPrice)}</td>
                  <td style={tableCellStyle || ui.tableCell()}>{formatCurrency(row.currentValue)}</td>
                  <td style={{ ...(tableCellStyle || ui.tableCell()), color: row.gainLoss >= 0 ? colors.green : colors.red }}>
                    {formatCurrency(row.gainLoss)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const sectionHeaderStyle = {
  textAlign: "center",
  marginBottom: "10px",
};

const sectionTitleStyle = {
  margin: 0,
  fontSize: "22px",
  fontWeight: 850,
  letterSpacing: "-0.6px",
  lineHeight: 1.1,
  color: colors.textPrimary,
};

const sectionSubtitleStyle = {
  margin: "6px auto 0 auto",
  maxWidth: "340px",
  color: colors.textMuted,
  fontSize: "12px",
  lineHeight: 1.45,
};

const holdingCardStyle = {
  ...ui.innerCard(true),
  padding: "16px",
};

const holdingHeaderStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  marginBottom: "14px",
};

const holdingAssetStyle = {
  fontWeight: 900,
  fontSize: 17,
  lineHeight: 1.1,
};

const holdingCurrentValueStyle = {
  fontWeight: 900,
  fontSize: 15,
  color: colors.green,
  textAlign: "right",
};

const holdingRowGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px 14px",
};
