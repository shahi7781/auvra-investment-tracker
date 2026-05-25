import { colors } from "../styles/theme";

function ProsperaLogo({ size = 44 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.32),
        background: "linear-gradient(135deg, #3b82f6, #2563eb)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontWeight: 900,
        fontSize: Math.round(size * 0.38),
        lineHeight: 1,
        flexShrink: 0,
        boxShadow: "0 12px 30px rgba(59, 130, 246, 0.25)",
        border: `1px solid ${colors.borderStrong || "rgba(96, 165, 250, 0.45)"}`,
      }}
      aria-label="Prospera logo"
    >
      ◎
    </div>
  );
}

export default ProsperaLogo;