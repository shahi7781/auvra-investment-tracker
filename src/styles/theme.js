export const colors = {
  pageBg: "#020617",
  cardBg: "#0f172a",
  cardBgSoft: "#111827",
  cardBgElevated: "#121b2f",
  border: "#334155",
  borderSoft: "#1e293b",

  textPrimary: "#f8fafc",
  textSecondary: "#cbd5e1",
  textMuted: "#94a3b8",

  blue: "#3b82f6",
  green: "#22c55e",
  red: "#ef4444",
  amber: "#f59e0b",
  purple: "#8b5cf6",
};

export const spacing = {
  pageMobile: "14px 12px",
  pageDesktop: "28px",
  sectionMobile: "16px",
  sectionDesktop: "22px",
  cardMobile: "14px",
  cardDesktop: "18px",
  stackMobile: "14px",
  stackDesktop: "20px",
};

export const radius = {
  sm: "10px",
  md: "14px",
  lg: "18px",
  xl: "22px",
  xxl: "28px",
  pill: "999px",
};

export const shadows = {
  card: "0 16px 42px rgba(0, 0, 0, 0.28)",
  soft: "0 10px 30px rgba(0, 0, 0, 0.20)",
  nav: "0 18px 45px rgba(0, 0, 0, 0.45)",
};

export const layout = {
  maxWidth: "430px",
  desktopMaxWidth: "1180px",
  bottomNavHeight: "96px",
  bottomNavHeightMobile: "96px",
  bottomNavHeightDesktop: "104px",
};

export const breakpoints = {
  mobile: "768px",
};

export const typography = {
  fontFamily:
    "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

  pageTitle: {
    fontSize: "clamp(28px, 8vw, 40px)",
    lineHeight: 1.05,
    fontWeight: 850,
    letterSpacing: "-0.05em",
  },

  appTitle: {
    fontSize: "clamp(28px, 8vw, 40px)",
    lineHeight: 1.05,
    fontWeight: 850,
    letterSpacing: "-0.05em",
  },

  sectionTitle: {
    fontSize: "clamp(24px, 6.8vw, 34px)",
    lineHeight: 1.1,
    fontWeight: 800,
    letterSpacing: "-0.045em",
  },

  cardTitle: {
    fontSize: "clamp(18px, 5vw, 25px)",
    lineHeight: 1.15,
    fontWeight: 750,
    letterSpacing: "-0.03em",
  },

  body: {
    fontSize: "clamp(14px, 3.7vw, 16px)",
    lineHeight: 1.55,
    fontWeight: 500,
  },

  bodySmall: {
    fontSize: "clamp(12px, 3.2vw, 14px)",
    lineHeight: 1.45,
    fontWeight: 500,
  },

  label: {
    fontSize: "clamp(12px, 3.25vw, 14px)",
    lineHeight: 1.35,
    fontWeight: 650,
    letterSpacing: "0.02em",
  },

  metric: {
    fontSize: "clamp(25px, 7vw, 36px)",
    lineHeight: 1.05,
    fontWeight: 850,
    letterSpacing: "-0.045em",
  },

  metricLarge: {
    fontSize: "clamp(34px, 10vw, 54px)",
    lineHeight: 1,
    fontWeight: 850,
    letterSpacing: "-0.06em",
  },

  metricSmall: {
    fontSize: "clamp(20px, 5.6vw, 28px)",
    lineHeight: 1.08,
    fontWeight: 800,
    letterSpacing: "-0.04em",
  },
};

export const ui = {
  page: (isMobile = true) => ({
    minHeight: "100dvh",
    width: "100%",
    maxWidth: "100%",
    overflowX: "hidden",
    background: colors.pageBg,
    color: colors.textPrimary,
    fontFamily: typography.fontFamily,
    paddingTop: isMobile ? "14px" : "28px",
    paddingLeft: isMobile ? "max(16px, env(safe-area-inset-left))" : "28px",
    paddingRight: isMobile ? "max(16px, env(safe-area-inset-right))" : "28px",
    paddingBottom: isMobile
      ? `calc(${layout.bottomNavHeightMobile} + 24px + env(safe-area-inset-bottom))`
      : `calc(${layout.bottomNavHeightDesktop} + 48px)`,
    display: "flex",
    justifyContent: "center",
    boxSizing: "border-box",
  }),

  shell: (isMobile = true) => ({
    width: "100%",
    maxWidth: isMobile ? layout.maxWidth : layout.desktopMaxWidth,
    minWidth: 0,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: isMobile ? spacing.stackMobile : spacing.stackDesktop,
    overflow: "hidden",
    boxSizing: "border-box",
  }),

  section: (isMobile = true) => ({
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    padding: isMobile ? "18px" : spacing.sectionDesktop,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    background:
      "linear-gradient(180deg, rgba(15,23,42,0.98), rgba(7,12,28,0.98))",
    boxShadow: shadows.card,
    overflow: "hidden",
    boxSizing: "border-box",
  }),

  innerCard: (isMobile = true) => ({
    width: "100%",
    minWidth: 0,
    padding: isMobile ? spacing.cardMobile : spacing.cardDesktop,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    background:
      "linear-gradient(180deg, rgba(17,24,39,0.96), rgba(8,13,28,0.96))",
    overflow: "hidden",
    boxSizing: "border-box",
  }),

  sectionHeaderBlock: () => ({
    textAlign: "center",
    marginBottom: "10px",
  }),

  sectionTitle: () => ({
    margin: 0,
    textAlign: "center",
    fontSize: "22px",
    fontWeight: 850,
    letterSpacing: "-0.6px",
    lineHeight: 1.1,
    color: colors.textPrimary,
    maxWidth: "100%",
    overflowWrap: "break-word",
  }),

  sectionSubtitle: () => ({
    margin: "6px auto 0 auto",
    maxWidth: "340px",
    textAlign: "center",
    color: colors.textMuted,
    fontSize: "12px",
    lineHeight: 1.45,
  }),

  // Backward-compatible helpers for older components
  sectionHeader: () => ({
    margin: "0 0 10px",
    textAlign: "center",
    fontSize: "22px",
    fontWeight: 850,
    letterSpacing: "-0.6px",
    lineHeight: 1.1,
    color: colors.textPrimary,
    maxWidth: "100%",
    overflowWrap: "break-word",
  }),

  sectionSubtext: () => ({
    margin: "6px auto 14px auto",
    maxWidth: "340px",
    textAlign: "center",
    color: colors.textMuted,
    fontSize: "12px",
    lineHeight: 1.45,
  }),

  tableWrap: {
    width: "100%",
    maxWidth: "100%",
    overflowX: "auto",
    overflowY: "hidden",
    WebkitOverflowScrolling: "touch",
    boxSizing: "border-box",
  },

  table: (isMobile = true, minWidth = "620px") => ({
    width: "100%",
    minWidth,
    borderCollapse: "separate",
    borderSpacing: 0,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    overflow: "hidden",
    fontSize: isMobile ? "12px" : "13px",
  }),

  th: () => ({
    borderBottom: `1px solid ${colors.border}`,
    borderRight: `1px solid ${colors.border}`,
    padding: "10px 9px",
    textAlign: "center",
    verticalAlign: "middle",
    background: colors.cardBgSoft,
    color: colors.textSecondary,
    whiteSpace: "nowrap",
    ...typography.bodySmall,
    fontWeight: 700,
  }),

  td: () => ({
    borderBottom: `1px solid ${colors.borderSoft}`,
    borderRight: `1px solid ${colors.borderSoft}`,
    padding: "10px 9px",
    color: colors.textSecondary,
    textAlign: "center",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
    ...typography.bodySmall,
  }),
};

export const getType = (key) => {
  return typography[key] || typography.body;
};

export const getFontSize = (key) => {
  return typography[key]?.fontSize || typography.body.fontSize;
};

export const getSpace = (key) => {
  return spacing[key] || spacing.cardMobile;
};
// Compatibility helpers used by the mobile table-card rework.
ui.card = ui.innerCard;
ui.tableHeader = ui.th;
ui.tableCell = ui.td;
colors.bg = colors.pageBg;
colors.surface = colors.cardBg;
colors.surface2 = colors.cardBgSoft;
colors.borderStrong = "rgba(96, 165, 250, 0.48)";
