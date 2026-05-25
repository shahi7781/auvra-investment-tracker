import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius, ui, getType, getSpace } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";
import ExpandableSection from "./ExpandableSection";

function PortfolioIntelligence() {
  const { portfolioIntelligence } = usePortfolio();
  const isMobile = useIsMobile();

  return (
    <section style={ui.section(isMobile)}>
      <div style={sectionHeaderStyle}>
        <h2 style={sectionTitleStyle}>Portfolio Intelligence</h2>
        <p style={sectionSubtitleStyle}>
          SIP discipline, forecast, risks, and monthly suggestions.
        </p>
      </div>

      <div style={getTopGridStyle(isMobile)}>
        <InsightCard
          title="SIP Discipline"
          value={`${portfolioIntelligence.sipDiscipline.score.toFixed(0)}/100`}
          message={portfolioIntelligence.sipDiscipline.message}
          valueColor={colors.blue}
          isMobile={isMobile}
        />

        <InsightCard
          title="Goal Forecast"
          value="Forecast"
          message={portfolioIntelligence.forecast.message}
          valueColor={colors.green}
          isMobile={isMobile}
        />
      </div>

      <div style={getSectionGridStyle(isMobile)}>
        <ExpandableSection
          title="Rebalancing Alerts"
          count={portfolioIntelligence.rebalancingAlerts.length}
          accent={colors.amber}
        >
          <InfoSection
            items={portfolioIntelligence.rebalancingAlerts}
            color={colors.amber}
            isMobile={isMobile}
          />
        </ExpandableSection>

        <ExpandableSection
          title="Portfolio Risks"
          count={portfolioIntelligence.risks.length}
          accent={colors.red}
        >
          <InfoSection
            items={portfolioIntelligence.risks}
            color={colors.red}
            isMobile={isMobile}
          />
        </ExpandableSection>

        <ExpandableSection
          title="Smart Monthly Suggestions"
          count={portfolioIntelligence.smartSuggestions.length}
          accent={colors.blue}
        >
          <InfoSection
            items={portfolioIntelligence.smartSuggestions}
            color={colors.blue}
            isMobile={isMobile}
          />
        </ExpandableSection>
      </div>
    </section>
  );
}

function InsightCard({ title, value, message, valueColor, isMobile }) {
  return (
    <div style={insightCardStyle(isMobile)}>
      <p style={insightTitleStyle(isMobile)}>{title}</p>

      <h3
        style={{
          ...insightValueStyle(isMobile),
          color: valueColor,
        }}
      >
        {value}
      </h3>

      <p style={insightMessageStyle(isMobile)}>{message}</p>
    </div>
  );
}

function InfoSection({ items, color, isMobile }) {
  return (
    <div style={getInfoSectionStyle(isMobile)}>
      {items.length === 0 ? (
        <p
          style={{
            color: colors.textMuted,
            margin: 0,
            ...getType("body", isMobile),
          }}
        >
          No alerts currently.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {items.map((item, index) => (
            <div
              key={index}
              style={{
                padding: isMobile ? "10px 12px" : "12px 14px",
                borderRadius: radius.md,
                background: `${color}15`,
                border: `1px solid ${color}30`,
                color,
                fontSize: isMobile ? "13px" : "14px",
                lineHeight: 1.55,
                fontWeight: 600,
              }}
            >
              {item.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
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

const insightCardStyle = (isMobile) => ({
  ...ui.innerCard(isMobile),
  padding: isMobile ? "14px 14px" : "22px",
  minHeight: isMobile ? "128px" : "170px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
});

const getTopGridStyle = (isMobile) => ({
  display: "grid",
  gridTemplateColumns: isMobile ? "1fr" : "repeat(2, minmax(0, 1fr))",
  gap: isMobile ? "10px" : getSpace("gridGap", isMobile),
  marginTop: isMobile ? "12px" : "18px",
});

const getSectionGridStyle = (isMobile) => ({
  display: "grid",
  gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))",
  gap: getSpace("gridGap", isMobile),
  marginTop: isMobile ? "14px" : "18px",
});

const insightTitleStyle = (isMobile) => ({
  margin: 0,
  color: colors.textMuted,
  textAlign: "center",
  ...getType("label", isMobile),
});

const insightValueStyle = (isMobile) => ({
  margin: isMobile ? "6px 0 6px" : "12px 0 10px",
  textAlign: "center",
  ...getType("metricLarge", isMobile),
  fontSize: isMobile ? "40px" : getType("metricLarge", isMobile).fontSize,
  lineHeight: 0.95,
});

const insightMessageStyle = (isMobile) => ({
  margin: "0 auto",
  color: colors.textSecondary,
  textAlign: "center",
  ...getType("body", isMobile),
  fontSize: isMobile ? "12px" : getType("body", isMobile).fontSize,
  lineHeight: isMobile ? 1.42 : getType("body", isMobile).lineHeight,
  maxWidth: "320px",
});

const getInfoSectionStyle = (isMobile) => ({
  padding: isMobile ? "12px 0 0" : "14px 0 0",
});

export default PortfolioIntelligence;