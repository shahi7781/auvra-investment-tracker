import { formatCurrency } from "../engine/planEngine";
import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius, shadows } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Landmark,
  Target,
  Activity,
} from "lucide-react";

function TopSummaryBar() {
  const isMobile = useIsMobile();

  const {
    portfolioValue,
    portfolioPL,
    goalProgress,
    portfolioIntelligence,
  } = usePortfolio();

  const profitLoss = Number(portfolioPL.totalProfitLoss || 0);
  const isProfit = profitLoss >= 0;

  const barStyle = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "repeat(5, 1fr)",
    gap: isMobile ? "12px" : "14px",
    marginBottom: "24px",
  };

  return (
    <section style={barStyle}>
      <KpiCard
        title="Portfolio"
        value={formatCurrency(portfolioValue.total)}
        icon={Landmark}
        accent={colors.blue}
        isMobile={isMobile}
      />

      <KpiCard
        title={isProfit ? "Profit" : "Loss"}
        value={formatCurrency(Math.abs(profitLoss))}
        icon={isProfit ? TrendingUp : TrendingDown}
        accent={isProfit ? colors.green : colors.red}
        valueColor={isProfit ? colors.green : colors.red}
        isMobile={isMobile}
      />

      <KpiCard
        title="Invested"
        value={formatCurrency(portfolioPL.totalInvested)}
        icon={Wallet}
        accent={colors.amber}
        valueColor={colors.amber}
        isMobile={isMobile}
      />

      <KpiCard
        title="Progress"
        value={`${goalProgress.toFixed(2)}%`}
        icon={Target}
        accent={colors.purple}
        valueColor={colors.purple}
        isMobile={isMobile}
      />

      <KpiCard
        title="SIP Score"
        value={`${portfolioIntelligence.sipDiscipline.score.toFixed(0)}/100`}
        icon={Activity}
        accent={colors.blue}
        valueColor={colors.textPrimary}
        isMobile={isMobile}
        wide
      />
    </section>
  );
}

function KpiCard({
  title,
  value,
  icon: Icon,
  accent = colors.blue,
  valueColor = colors.textPrimary,
  isMobile,
  wide = false,
}) {
  return (
    <div
      style={{
        padding: isMobile ? "13px 14px" : "18px",
        minHeight: isMobile ? "76px" : "100px",
        border: `1px solid ${accent}35`,
        borderRadius: radius.lg,
        background: `linear-gradient(135deg, ${colors.cardBg}, ${colors.cardBgSoft})`,
        boxShadow: shadows.card,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        gridColumn: isMobile && wide ? "1 / -1" : "auto",
      }}
    >
      <div
        style={{
          width: isMobile ? "38px" : "44px",
          height: isMobile ? "38px" : "44px",
          borderRadius: radius.md,
          background: `${accent}18`,
          border: `1px solid ${accent}35`,
          color: accent,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Icon size={isMobile ? 19 : 22} strokeWidth={2.2} />
      </div>

      <div
        style={{
          minWidth: 0,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: isMobile ? "12px" : "13px",
            color: colors.textMuted,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {title}
        </p>

        <h3
          style={{
            margin: 0,
            fontSize: isMobile ? "18px" : "26px",
            fontWeight: 900,
            color: valueColor,
            lineHeight: 1.05,
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </h3>
      </div>
    </div>
  );
}

export default TopSummaryBar;