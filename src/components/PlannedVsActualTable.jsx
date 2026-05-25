import React from "react";
import { ui, colors } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";
import SwipeCarousel from "./SwipeCarousel";

const formatCurrency = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value || 0));
const formatNumber = (value, digits = 2) => Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: digits });

export default function PlannedVsActualTable({ rows = [], comparison = null }) {
  const isMobile = useIsMobile();
    const comparisonRows = comparison
    ? [
        {
          asset: "Nifty 50",
          planned: comparison.nifty?.planned || 0,
          actual: comparison.nifty?.actual || 0,
          difference: comparison.nifty?.difference || 0,
        },
        {
          asset: "Gold",
          planned: comparison.gold?.planned || 0,
          actual: comparison.gold?.actual || 0,
          difference: comparison.gold?.difference || 0,
        },
        {
          asset: "Mid-cap",
          planned: comparison.midcap?.planned || 0,
          actual: comparison.midcap?.actual || 0,
          difference: comparison.midcap?.difference || 0,
        },
      ]
    : [];

  const displayRows = rows.length > 0 ? rows : comparisonRows;
  const totalPlanned = displayRows.reduce((s, r) => s + (r.planned || 0), 0);
  const totalActual = displayRows.reduce((s, r) => s + (r.actual || 0), 0);
  const totalDiff = totalActual - totalPlanned;
  const allRows = [
    {
      asset: "Total",
      planned: totalPlanned,
      actual: totalActual,
      difference: totalDiff,
      total: true,
    },
    ...displayRows,
  ];

  const mobileRows = [
    {
      asset: "Total",
      planned: totalPlanned,
      actual: totalActual,
      difference: totalDiff,
      total: true,
    },
    ...displayRows,
  ];

  return (
    <section style={ui.section()}>
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Planned vs Actual</h2>
        <p style={ui.sectionSubtitle()}>
          Planned SIP allocation compared with actual monthly investment.
        </p>
      </div>
      {isMobile ? (
        <SwipeCarousel
          items={allRows.map((r) => (
            <article
              key={r.asset}
              className="mobile-row-card"
              style={{
                minHeight: 145,
                margin: 0,
                ...(r.total ? { borderColor: colors.borderStrong } : {}),
              }}
            >
              <div className="mobile-row-title">
                <div style={{ fontWeight: 900, fontSize: 17 }}>{r.asset}</div>

                <div
                  style={{
                    color: (r.difference || 0) >= 0 ? colors.green : colors.red,
                    fontWeight: 900,
                  }}
                >
                  {formatCurrency(r.difference || 0)}
                </div>
              </div>

              <div className="mobile-row-grid">
                <div>
                  <div className="mobile-row-label">Planned</div>
                  <div className="mobile-row-value">
                    {formatCurrency(r.planned || 0)}
                  </div>
                </div>

                <div>
                  <div className="mobile-row-label">Actual</div>
                  <div className="mobile-row-value">
                    {formatCurrency(r.actual || 0)}
                  </div>
                </div>
              </div>
            </article>
          ))}
        />
      ) : (
        <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr>{["Asset", "Planned", "Actual", "Difference"].map((h) => <th key={h} style={ui.tableHeader()}>{h}</th>)}</tr></thead><tbody>{allRows.map((r) => <tr key={r.asset}><td style={ui.tableCell()}>{r.asset}</td><td style={ui.tableCell()}>{formatCurrency(r.planned || 0)}</td><td style={ui.tableCell()}>{formatCurrency(r.actual || 0)}</td><td style={{ ...ui.tableCell(), color: (r.difference || 0) >= 0 ? colors.green : colors.red }}>{formatCurrency(r.difference || 0)}</td></tr>)}</tbody></table></div>
      )}
    </section>
  );
}