import { formatCurrency } from "../engine/planEngine";
import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius } from "../styles/theme";
import SwipeCarousel from "./SwipeCarousel";

function GoalSummary() {
  const {
    totalPlannedInvested,
    totalActualInvested,
    goalProgress,
    goalGap,
    projected10YearValue,
    activePhase,
    appSettings,
  } = usePortfolio();

  const goal = appSettings.goal;

  const planSlides = [
    <PlanCard
      eyebrow="Goal Progress"
      title="Goal Details"
      status="On Track"
    >
      <InfoRow label="Goal" value={goal.name} />
      <InfoRow label="Target" value={formatCurrency(goal.targetAmount)} />
      <InfoRow
        label="Expected Return"
        value={`${goal.expectedAnnualReturn}%`}
      />
    </PlanCard>,

    <PlanCard
      eyebrow="Investment Status"
      title="Progress Summary"
      status={`${goalProgress.toFixed(2)}%`}
    >
      <InfoRow
        label="Planned So Far"
        value={formatCurrency(totalPlannedInvested)}
      />
      <InfoRow
        label="Actual Invested"
        value={formatCurrency(totalActualInvested)}
      />
      <InfoRow
        label="Gap to Goal"
        value={formatCurrency(goalGap)}
      />
    </PlanCard>,

    <PlanCard
      eyebrow="Current Strategy"
      title="Active Phase"
      status={activePhase?.name || "No Phase"}
    >
      <InfoRow
        label="Phase"
        value={activePhase?.name || "No Phase"}
      />
      <InfoRow
        label="Monthly SIP"
        value={formatCurrency(activePhase?.monthlySip || 0)}
      />
      <InfoRow
        label="Projected 10Y"
        value={formatCurrency(projected10YearValue)}
      />
    </PlanCard>,
  ];

  return (
    <section style={planWrapperStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Plan Overview</h2>
        <p style={subtitleStyle}>
          Your goal, progress, current phase, and long-term projection.
        </p>
      </div>

      <SwipeCarousel items={planSlides} />
    </section>
  );
}

function PlanCard({ eyebrow, title, status, children }) {
  return (
    <div style={planCardStyle}>
      <div style={topRowStyle}>
        <span style={eyebrowStyle}>{eyebrow}</span>
        <span style={statusPillStyle}>{status}</span>
      </div>

      <h3 style={cardTitleStyle}>{title}</h3>

      <div style={rowsWrapStyle}>{children}</div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={rowStyle}>
      <span style={labelStyle}>{label}</span>
      <strong style={valueStyle}>{value}</strong>
    </div>
  );
}

const planWrapperStyle = {
  padding: "14px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background:
    "linear-gradient(180deg, rgba(15,23,42,0.78), rgba(8,13,30,0.94))",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  boxShadow: "0 18px 45px rgba(0,0,0,0.24)",
  overflow: "hidden",
};

const headerStyle = {
  textAlign: "center",
  marginBottom: "10px",
};

const titleStyle = {
  margin: 0,
  fontSize: "22px",
  fontWeight: 850,
  letterSpacing: "-0.6px",
  color: colors.textPrimary,
};

const subtitleStyle = {
  margin: "6px auto 0 auto",
  maxWidth: "340px",
  color: colors.textMuted,
  fontSize: "12px",
  lineHeight: 1.45,
};

const planCardStyle = {
  width: "100%",
  height: "240px",
  boxSizing: "border-box",
  padding: "16px",
  borderRadius: radius.md,
  border: "1px solid rgba(148,163,184,0.22)",
  background:
    "radial-gradient(circle at top, rgba(37,99,235,0.10), transparent 42%), linear-gradient(145deg, rgba(7,12,28,0.98), rgba(2,6,23,0.98))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03)",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
};

const topRowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  marginBottom: "12px",
};

const eyebrowStyle = {
  color: "#93C5FD",
  fontSize: "11px",
  fontWeight: 800,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
};

const statusPillStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  maxWidth: "145px",
  padding: "6px 11px",
  borderRadius: "999px",
  border: "1px solid rgba(59,130,246,0.48)",
  background:
    "linear-gradient(180deg, rgba(37,99,235,0.20), rgba(15,23,42,0.76))",
  color: "#3B82F6",
  fontSize: "11px",
  fontWeight: 800,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  boxShadow: `
    inset 0 1px 0 rgba(147,197,253,0.18),
    0 0 16px rgba(37,99,235,0.14)
  `,
};

const cardTitleStyle = {
  margin: 0,
  color: colors.textPrimary,
  fontSize: "19px",
  fontWeight: 850,
  letterSpacing: "-0.35px",
  lineHeight: 1.1,
  textAlign: "center",
};

const rowsWrapStyle = {
  display: "grid",
  gap: "6px",
  marginTop: "28px",
};

const rowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "14px",
  padding: "8px 0",
  borderBottom: "1px solid rgba(148,163,184,0.09)",
};

const labelStyle = {
  color: colors.textMuted,
  fontSize: "14px",
  fontWeight: 500,
};

const valueStyle = {
  color: colors.textPrimary,
  textAlign: "right",
  fontSize: "15px",
  fontWeight: 800,
  letterSpacing: "-0.25px",
};

export default GoalSummary;