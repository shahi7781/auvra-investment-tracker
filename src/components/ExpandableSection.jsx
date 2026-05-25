import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { colors, radius, getType } from "../styles/theme";
import { useIsMobile } from "../hooks/useIsMobile";

function ExpandableSection({ title, count, accent, children }) {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div style={wrapperStyle}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        style={getButtonStyle(isMobile)}
      >
        <span style={getTitleStyle(isMobile)}>{title}</span>

        <span style={rightSideStyle}>
          {typeof count === "number" && (
            <span style={getCountStyle(accent, isMobile)}>{count}</span>
          )}

          <ChevronDown
            size={isMobile ? 16 : 20}
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "0.2s ease",
              color: colors.textMuted,
            }}
          />
        </span>
      </button>

      {open && <div>{children}</div>}
    </div>
  );
}

const wrapperStyle = {
  width: "100%",
};

const getButtonStyle = (isMobile) => ({
  width: "100%",
  minHeight: isMobile ? "48px" : "60px",
  padding: isMobile ? "10px 12px" : "14px 16px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: "rgba(15, 23, 42, 0.72)",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",

  color: colors.textPrimary,
  cursor: "pointer",
});

const getTitleStyle = (isMobile) => ({
  textAlign: "left",
  ...getType("cardTitle", isMobile),

  fontSize: isMobile ? "15.5px" : getType("cardTitle", isMobile).fontSize,
  lineHeight: 1.1,

  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",

  flex: 1,
  minWidth: 0,
});

const rightSideStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  flexShrink: 0,
};

const getCountStyle = (accent, isMobile) => ({
  minWidth: isMobile ? "26px" : "32px",
  height: isMobile ? "26px" : "32px",
  padding: "0 7px",

  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",

  borderRadius: "999px",
  background: `${accent}18`,
  border: `1px solid ${accent}35`,
  color: accent,

  fontSize: isMobile ? "12px" : "13px",
  fontWeight: 800,
});

export default ExpandableSection;