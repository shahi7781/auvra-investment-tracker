import AuvraLogo from "../assets/auvra-logo.png";
import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius, typography } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";
import { Wallet, TrendingUp, TrendingDown, Target, PieChart } from "lucide-react";
function AppHero() {
  const isMobile = useIsMobile();

  const {
    totalActualInvested,
    portfolioTotalValue,
    portfolioPL,
    portfolioIntelligence,
    activePhase,
    appSettings,
  } = usePortfolio();

  const profitLossAmount = Number(portfolioPL?.totalProfitLoss || 0);
  const isProfit = profitLossAmount >= 0;

  const targetAmount = Number(appSettings?.goal?.targetAmount || 0);

  const progress =
    targetAmount > 0
      ? Math.min((Number(portfolioTotalValue || 0) / targetAmount) * 100, 100)
      : 0;

  return (
    <section style={getHeroStyle(isMobile)}>
      <div style={heroTopStyle}>
        <div style={brandWrapStyle}>
          <img
            src={AuvraLogo}
            alt="Auvra"
            style={getAuvraLogoStyle(isMobile)}
          />
        </div>

        <span style={phaseBadgeStyle}>
          {activePhase?.name || "No Phase"}
        </span>
      </div>

      <div style={getMetricGridStyle(isMobile)}>
        <MetricCard
          label="Portfolio"
          value={formatCurrency(portfolioTotalValue)}
          accent={colors.blue}
          icon={PieChart}
          isMobile={isMobile}
        />

        <MetricCard
          label={isProfit ? "Profit" : "Loss"}
          value={formatCurrency(Math.abs(profitLossAmount))}
          accent={isProfit ? colors.green : colors.red}
          icon={isProfit ? TrendingUp : TrendingDown}
          isMobile={isMobile}
        />

        <MetricCard
          label="Invested"
          value={formatCurrency(totalActualInvested)}
          accent={colors.amber}
          icon={Wallet}
          isMobile={isMobile}
        />

        <MetricCard
          label="Progress"
          value={`${progress.toFixed(2)}%`}
          accent={colors.purple}
          icon={Target}
          isMobile={isMobile}
        />
      </div>

      <div style={getSipScoreStyle(isMobile)}>
        <span>SIP Score</span>
        <strong>
          {Number(portfolioIntelligence?.sipDiscipline?.score || 0).toFixed(0)}
          /100
        </strong>
      </div>
    </section>
  );
}

function MetricCard({ label, value, accent, icon: Icon, isMobile }) {
  return (
    <div
      style={{
        ...getMetricCardStyle(isMobile),
        borderColor: `${accent}35`,
        background: `linear-gradient(135deg, rgba(15,23,42,0.95), ${accent}10)`,
      }}
    >
      <div style={getMetricIconStyle(accent, isMobile)}>
        <Icon size={isMobile ? 21 : 23} strokeWidth={2.3} />
      </div>

      <div style={{ minWidth: 0 }}>
        <p style={getMetricLabelStyle(isMobile)}>{label}</p>
        <strong style={getMetricValueStyle(isMobile, accent)}>{value}</strong>
      </div>
    </div>
  );
}

function formatCurrency(value) {
  const number = Number(value || 0);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(number);
}

const getHeroStyle = (isMobile) => ({
  width: "100%",
  boxSizing: "border-box",
  padding: isMobile ? "4px 0 0" : "10px 0 4px",
});

const heroTopStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "8px",
  marginBottom: "6px",
  minHeight: "56px",
};

const brandWrapStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-start",
  minWidth: 0,
  height: "56px",
};

const getAuvraLogoStyle = (isMobile) => ({
  width: isMobile ? "150px" : "178px",
  height: isMobile ? "58px" : "64px",
  objectFit: "contain",
  objectPosition: "left center",
  display: "block",
  transform: isMobile ? "translateX(-6px)" : "translateX(-8px)",
  filter: "drop-shadow(0 8px 18px rgba(245, 158, 11, 0.14))",
});

const phaseBadgeStyle = {
  flexShrink: 0,
  padding: "7px 11px",
  borderRadius: "999px",
  background: "rgba(59,130,246,0.14)",
  border: `1px solid rgba(59,130,246,0.35)`,
  color: colors.textSecondary,
  fontSize: "12px",
  lineHeight: 1,
  fontWeight: 800,
  whiteSpace: "nowrap",
};

const getMetricGridStyle = (isMobile) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: isMobile ? "9px" : "14px",
});

const getMetricCardStyle = (isMobile) => ({
  minWidth: 0,
  padding: isMobile ? "10px 12px" : "18px",
  minHeight: isMobile ? "66px" : "auto",
  borderRadius: isMobile ? radius.md : radius.lg,
  border: `1px solid ${colors.border}`,
  boxSizing: "border-box",
  display: "grid",
  gridTemplateColumns: isMobile ? "38px 1fr" : "42px 1fr",
  alignItems: "center",
  gap: isMobile ? "10px" : "12px",
});

const getMetricIconStyle = (accent, isMobile) => ({
  width: isMobile ? "39px" : "42px",
  height: isMobile ? "39px" : "42px",
  borderRadius: isMobile ? "13px" : "14px",
  display: "grid",
  placeItems: "center",
  color: accent,
  background: `${accent}14`,
  border: `1px solid ${accent}30`,
  boxShadow: `0 8px 20px ${accent}16`,
  flexShrink: 0,
});

const getMetricLabelStyle = (isMobile) => ({
  margin: "0 0 4px",
  color: colors.textMuted,
  fontSize: isMobile ? "12px" : typography.label,
  lineHeight: 1.1,
  fontWeight: 700,
});

const getMetricValueStyle = (isMobile, accent) => ({
  display: "block",
  color: accent,
  fontSize: isMobile ? "17px" : typography.metricSmall,
  lineHeight: 1.05,
  fontWeight: 900,
  letterSpacing: "-0.035em",
  wordBreak: "break-word",
});

const getSipScoreStyle = (isMobile) => ({
  marginTop: isMobile ? "10px" : "16px",
  padding: isMobile ? "13px 16px" : "18px 22px",
  borderRadius: isMobile ? radius.md : radius.lg,
  border: `1px solid rgba(59,130,246,0.35)`,
  background:
    "linear-gradient(135deg, rgba(30,64,175,0.28), rgba(15,23,42,0.95))",
  color: colors.textPrimary,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  fontSize: isMobile ? "15px" : typography.body,
  lineHeight: 1.2,
  fontWeight: 800,
});

export default AppHero;