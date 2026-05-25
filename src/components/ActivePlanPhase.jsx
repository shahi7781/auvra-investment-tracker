import { formatCurrency } from "../engine/planEngine";
import { colors, radius } from "../styles/theme";

function ActivePlanPhase({ activePhase, sectionStyle, formatMonth }) {
  if (!activePhase) {
    return (
      <section style={sectionStyle}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>Active Plan Phase</h2>
          <p style={subtitleStyle}>Your current investment phase for this month.</p>
        </div>

        <div style={emptyCardStyle}>
          <div style={emptyIconStyle}>!</div>
          <h3 style={emptyTitleStyle}>No Active Phase</h3>
          <p style={emptyTextStyle}>No investment plan found for this month.</p>
        </div>
      </section>
    );
  }

  const phasePeriod = `${formatMonth(activePhase.from)} to ${formatMonth(
    activePhase.to
  )}`;

  return (
    <section style={sectionStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Active Plan Phase</h2>
        <p style={subtitleStyle}>Your current SIP structure and active allocation period.</p>
      </div>

      <div style={phaseCardStyle}>
        <div style={topRowStyle}>
          <div>
            <p style={eyebrowStyle}>Current Phase</p>
            <h3 style={phaseTitleStyle}>{activePhase.name}</h3>
          </div>

          <span style={activePillStyle}>Active</span>
        </div>

        <div style={highlightBoxStyle}>
          <span style={highlightLabelStyle}>Monthly SIP</span>
          <strong style={highlightValueStyle}>
            {formatCurrency(activePhase.monthlySip)}
          </strong>
        </div>

        <div style={detailsGridStyle}>
          <InfoTile label="Period" value={phasePeriod} />
          <InfoTile
            label="Start"
            value={formatMonth(activePhase.from)}
          />
          <InfoTile
            label="End"
            value={formatMonth(activePhase.to)}
          />
        </div>
      </div>
    </section>
  );
}

function InfoTile({ label, value }) {
  return (
    <div style={tileStyle}>
      <span style={tileLabelStyle}>{label}</span>
      <strong style={tileValueStyle}>{value}</strong>
    </div>
  );
}

const headerStyle = {
  textAlign: "center",
  marginBottom: "18px",
};

const titleStyle = {
  margin: 0,
  fontSize: "clamp(26px, 6vw, 36px)",
  lineHeight: 1.1,
  fontWeight: 800,
  letterSpacing: "-0.04em",
  color: colors.textPrimary,
};

const subtitleStyle = {
  margin: "10px auto 0",
  maxWidth: "440px",
  fontSize: "clamp(14px, 3.6vw, 16px)",
  lineHeight: 1.5,
  color: colors.textMuted,
};

const phaseCardStyle = {
  position: "relative",
  overflow: "hidden",
  padding: "18px",
  borderRadius: radius.xl || "24px",
  border: `1px solid ${colors.border}`,
  background:
    "radial-gradient(circle at top right, rgba(59, 130, 246, 0.15), transparent 34%), linear-gradient(145deg, rgba(15, 23, 42, 0.96), rgba(8, 13, 30, 0.98))",
  boxShadow: "0 18px 45px rgba(0, 0, 0, 0.28)",
};

const topRowStyle = {
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "12px",
  marginBottom: "16px",
};

const eyebrowStyle = {
  margin: "0 0 6px",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: colors.textMuted,
};

const phaseTitleStyle = {
  margin: 0,
  fontSize: "clamp(20px, 5vw, 28px)",
  lineHeight: 1.15,
  fontWeight: 850,
  letterSpacing: "-0.035em",
  color: colors.textPrimary,
};

const activePillStyle = {
  flexShrink: 0,
  padding: "7px 11px",
  borderRadius: "999px",
  fontSize: "12px",
  lineHeight: 1,
  fontWeight: 800,
  color: "#22c55e",
  background: "rgba(34, 197, 94, 0.12)",
  border: "1px solid rgba(34, 197, 94, 0.35)",
};

const highlightBoxStyle = {
  display: "grid",
  gap: "8px",
  padding: "18px",
  marginBottom: "14px",
  borderRadius: radius.lg || "18px",
  border: "1px solid rgba(59, 130, 246, 0.35)",
  background:
    "linear-gradient(145deg, rgba(37, 99, 235, 0.16), rgba(15, 23, 42, 0.72))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
};

const highlightLabelStyle = {
  fontSize: "13px",
  fontWeight: 650,
  color: colors.textMuted,
};

const highlightValueStyle = {
  fontSize: "clamp(28px, 8vw, 40px)",
  lineHeight: 1,
  fontWeight: 900,
  letterSpacing: "-0.045em",
  color: "#3b82f6",
};

const detailsGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
  gap: "12px",
};

const tileStyle = {
  minHeight: "74px",
  display: "grid",
  alignContent: "center",
  gap: "6px",
  padding: "13px",
  borderRadius: radius.lg || "18px",
  border: `1px solid ${colors.border}`,
  background: "rgba(15, 23, 42, 0.58)",
};

const tileLabelStyle = {
  fontSize: "12px",
  color: colors.textMuted,
};

const tileValueStyle = {
  fontSize: "14px",
  lineHeight: 1.25,
  fontWeight: 800,
  color: colors.textPrimary,
};

const emptyCardStyle = {
  minHeight: "180px",
  display: "grid",
  placeItems: "center",
  textAlign: "center",
  gap: "8px",
  padding: "22px",
  borderRadius: radius.xl || "24px",
  border: `1px solid ${colors.border}`,
  background:
    "linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(8, 13, 30, 0.96))",
};

const emptyIconStyle = {
  width: "38px",
  height: "38px",
  display: "grid",
  placeItems: "center",
  borderRadius: "50%",
  fontSize: "18px",
  fontWeight: 900,
  color: "#f59e0b",
  background: "rgba(245, 158, 11, 0.12)",
  border: "1px solid rgba(245, 158, 11, 0.35)",
};

const emptyTitleStyle = {
  margin: "4px 0 0",
  fontSize: "20px",
  fontWeight: 850,
  color: colors.textPrimary,
};

const emptyTextStyle = {
  margin: 0,
  fontSize: "14px",
  lineHeight: 1.5,
  color: colors.textMuted,
};

export default ActivePlanPhase;