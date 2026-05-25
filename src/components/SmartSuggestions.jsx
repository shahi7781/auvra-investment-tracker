import { colors, radius, ui } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";

function SmartSuggestions({ suggestions, sectionStyle }) {
  const isMobile = useIsMobile();

  return (
    <section style={sectionStyle}>
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Smart Suggestions</h2>
        <p style={ui.sectionSubtitle()}>
          Actionable reminders based on this month’s investment status.
        </p>
      </div>

      {suggestions.length === 0 ? (
        <p style={{ color: colors.textMuted }}>No suggestions available.</p>
      ) : (
        <div style={suggestionListStyle}>
          {suggestions.map((suggestion, index) => (
            <div key={index} style={getSuggestionCardStyle(isMobile)}>
              <span style={getIconStyle(isMobile)}>💡</span>
              <p style={getMessageStyle(isMobile)}>{suggestion}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

const suggestionListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  marginTop: "12px",
};

const getSuggestionCardStyle = (isMobile) => ({
  display: "flex",
  gap: isMobile ? "9px" : "12px",
  alignItems: "flex-start",
  padding: isMobile ? "10px 11px" : "13px 14px",
  borderRadius: radius.md,
  background: "rgba(59, 130, 246, 0.09)",
  border: `1px solid rgba(59, 130, 246, 0.22)`,
});

const getIconStyle = (isMobile) => ({
  fontSize: isMobile ? "13px" : "16px",
  marginTop: "3px",
  flexShrink: 0,
  lineHeight: 1,
});

const getMessageStyle = (isMobile) => ({
  margin: 0,
  color: colors.textSecondary,
  lineHeight: isMobile ? 1.42 : 1.5,
  fontSize: isMobile ? "12px" : "14px",
  fontWeight: 550,
  textAlign: "left",
});

export default SmartSuggestions;