import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";
import SwipeCarousel from "./SwipeCarousel";

function PortfolioAnalytics({
  sectionStyle,
  tableHeaderStyle,
  tableCellStyle,
}) {
  const {
    consistencyData,
    adherenceData,
    portfolioGrowth,
    allocationDrift,
    activePhase,
    assetAllocation,
  } = usePortfolio();
  const isMobile = useIsMobile();
  const driftRows = [
    { asset: "Nifty 50", target: activePhase?.allocation?.nifty || 0, actual: assetAllocation.nifty, drift: allocationDrift.nifty },
    { asset: "Gold ETF", target: activePhase?.allocation?.gold || 0, actual: assetAllocation.gold, drift: allocationDrift.gold },
    { asset: "Mid-cap", target: activePhase?.allocation?.midcap || 0, actual: assetAllocation.midcap, drift: allocationDrift.midcap },
  ];

  return (
    <section style={sectionStyle}>
      <div style={sectionHeaderStyle}>
        <h2 style={sectionTitleStyle}>Portfolio Analytics Summary</h2>
        <p style={sectionSubtitleStyle}>
          Consistency, adherence, growth, and allocation drift.
        </p>
      </div>

      <div style={summaryGridStyle(isMobile)}>
        <MetricCard
          title="Total Months Tracked"
          value={consistencyData.totalMonths}
        />

        <MetricCard
          title="Investment Consistency"
          value={`${consistencyData.consistency.toFixed(2)}%`}
        />

        <MetricCard
          title="Plan Adherence"
          value={`${adherenceData.adherence.toFixed(2)}%`}
        />

        <MetricCard
          title="Portfolio Growth"
          value={`${portfolioGrowth.growthPercentage.toFixed(2)}%`}
          valueColor={
            portfolioGrowth.growthPercentage >= 0
              ? colors.green
              : colors.red
          }
        />
      </div>

      <h3 style={allocationDriftTitleStyle}>Allocation Drift</h3>

      {isMobile ? (
        <SwipeCarousel
          items={driftRows.map((r) => {
            const status = getDriftStatus(r.drift);
            return (
              <div key={r.asset} style={driftCardStyle}>
                <div style={driftCardHeaderStyle}>
                  <div style={{ fontWeight: 900 }}>{r.asset}</div>
                  <span style={getStatusBadgeStyle(status)}>{status}</span>
                </div>

                <div style={driftCardGridStyle}>
                  <div>
                    <div style={driftMetricLabelStyle}>Target %</div>
                    <div style={driftMetricValueStyle}>{Number(r.target || 0).toFixed(2)}%</div>
                  </div>
                  <div>
                    <div style={driftMetricLabelStyle}>Actual %</div>
                    <div style={driftMetricValueStyle}>{Number(r.actual || 0).toFixed(2)}%</div>
                  </div>
                  <div>
                    <div style={driftMetricLabelStyle}>Drift</div>
                    <div style={{ ...driftMetricValueStyle, color: getDriftColor(r.drift) }}>{Number(r.drift || 0).toFixed(2)}%</div>
                  </div>
                </div>
              </div>
            );
          })}
        />
      ) : (
        <div style={tableScrollStyle}>
          <table style={tableStyle}>
            <thead><tr><th style={tableHeaderStyle}>Asset</th><th style={tableHeaderStyle}>Target %</th><th style={tableHeaderStyle}>Actual %</th><th style={tableHeaderStyle}>Drift</th><th style={tableHeaderStyle}>Status</th></tr></thead>
            <tbody>{driftRows.map((r) => <DriftRow key={r.asset} {...r} tableCellStyle={tableCellStyle} />)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function MetricCard({
  title,
  value,
  valueColor = colors.textPrimary,
}) {
  return (
    <div style={metricCardStyle}>
      <p style={metricTitleStyle}>{title}</p>
      <h3 style={{ ...metricValueStyle, color: valueColor }}>
        {value}
      </h3>
    </div>
  );
}

function DriftRow({
  asset,
  target,
  actual,
  drift,
  tableCellStyle,
}) {
  const status = getDriftStatus(drift);

  return (
    <tr>
      <td style={tableCellStyle}>
        <strong style={{ color: colors.textPrimary }}>{asset}</strong>
      </td>

      <td style={tableCellStyle}>
        {Number(target || 0).toFixed(2)}%
      </td>

      <td style={tableCellStyle}>
        {Number(actual || 0).toFixed(2)}%
      </td>

      <td
        style={{
          ...tableCellStyle,
          color: getDriftColor(drift),
          fontWeight: 700,
        }}
      >
        {Number(drift || 0).toFixed(2)}%
      </td>

      <td style={tableCellStyle}>
        <span style={getStatusBadgeStyle(status)}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function getDriftStatus(drift) {
  const value = Number(drift || 0);

  if (value > 5) return "Over";
  if (value < -5) return "Under";
  return "Balanced";
}

function getDriftColor(drift) {
  const value = Number(drift || 0);

  if (value > 5) return colors.amber;
  if (value < -5) return colors.red;
  return colors.green;
}

function getStatusBadgeStyle(status) {
  const base = {
    display: "inline-flex",
    padding: "5px 10px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: 700,
  };

  if (status === "Balanced") {
    return {
      ...base,
      background: "rgba(34, 197, 94, 0.12)",
      color: colors.green,
    };
  }

  if (status === "Over") {
    return {
      ...base,
      background: "rgba(245, 158, 11, 0.12)",
      color: colors.amber,
    };
  }

  return {
    ...base,
    background: "rgba(239, 68, 68, 0.12)",
    color: colors.red,
  };
}

const sectionHeaderStyle = {
  textAlign: "center",
  marginBottom: "0px",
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

const summaryGridStyle = (isMobile) => ({
  display: "grid",
  gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
  gap: "10px",
  marginTop: "14px",
  width: "100%",
  minWidth: 0,
});

const metricCardStyle = {
  width: "100%",
  minWidth: 0,
  padding: "13px 14px",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.md,
  background:
    "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(9,14,31,0.96))",
  overflow: "hidden",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "12px",
};

const metricTitleStyle = {
  margin: 0,
  color: colors.textMuted,
  fontSize: "13px",
  lineHeight: 1.35,
  fontWeight: 600,
};

const metricValueStyle = {
  margin: 0,
  fontSize: "21px",
  lineHeight: 1,
  fontWeight: 900,
  textAlign: "right",
  whiteSpace: "nowrap",
};

const allocationDriftTitleStyle = {
  margin: "16px 0 10px",
  fontSize: "16px",
  lineHeight: 1.15,
  fontWeight: 850,
  letterSpacing: "-0.2px",
  color: colors.textPrimary,
};

const driftCardStyle = {
  width: "100%",
  minWidth: 0,
  padding: "16px",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.md,
  background: "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(9,14,31,0.96))",
  boxSizing: "border-box",
};

const driftCardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  marginBottom: "14px",
};

const driftCardGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px 14px",
};

const driftMetricLabelStyle = {
  color: colors.textMuted,
  fontSize: "12px",
  fontWeight: 700,
  marginBottom: "4px",
};

const driftMetricValueStyle = {
  color: colors.textPrimary,
  fontSize: "15px",
  fontWeight: 800,
};

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  minWidth: "560px",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.lg,
  overflow: "hidden",
};

const tableScrollStyle = {
  width: "100%",
  maxWidth: "100%",
  overflowX: "auto",
  overflowY: "hidden",
  WebkitOverflowScrolling: "touch",
  borderRadius: radius.lg,
};

export default PortfolioAnalytics;