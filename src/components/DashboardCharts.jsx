import { useEffect, useRef, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  AreaChart,
  Area,
  CartesianGrid,
  LabelList,
} from "recharts";
import { colors, radius } from "../styles/theme";
import SwipeCarousel from "./SwipeCarousel";

const chartTheme = {
  niftyBlue: "#2563EB",
  niftyGlow: "#38BDF8",
  gold: "#FBBF24",
  goldDeep: "#D97706",
  midcap: "#8B5CF6",
  midcapLight: "#A855F7",
  investedBlue: "#4F46E5",
  investedGlow: "#818CF8",
  timelineBlue: "#38BDF8",
};

function DashboardCharts({
  portfolioValue,
  portfolioPL,
  assetAllocation,
  monthlyTimeline,
  goalProgress,
  goalName,
}) {
  const allocationData = [
    {
      name: "Nifty 50",
      shortName: "Nifty",
      value: Number(assetAllocation.nifty || 0),
      color: chartTheme.niftyBlue,
      displayColor: "#3B82F6",
      gradient: "url(#niftyGradient)",
    },
    {
      name: "Gold ETF",
      shortName: "Gold",
      value: Number(assetAllocation.gold || 0),
      color: chartTheme.gold,
      displayColor: chartTheme.gold,
      gradient: "url(#goldGradient)",
    },
    {
      name: "Mid-cap",
      shortName: "Mid-cap",
      value: Number(assetAllocation.midcap || 0),
      color: chartTheme.midcap,
      displayColor: chartTheme.midcapLight,
      gradient: "url(#midcapGradient)",
    },
  ].filter((item) => item.value > 0);

  const valueData = [
    {
      name: "Invested",
      value: Number(portfolioPL.totalInvested || 0),
      fill: "url(#investedBarGradient)",
      tooltipColor: chartTheme.investedGlow,
    },
    {
      name: "Current",
      value: Number(portfolioValue.total || 0),
      fill: "url(#currentBarGradient)",
      tooltipColor: chartTheme.gold,
    },
  ];

  const progressValue = Math.min(Number(goalProgress || 0), 100);

  const timelineData = monthlyTimeline.map((item) => ({
    month: formatMonth(item.month),
    value: Number(
      item.totalInvested ||
        item.cumulativeInvested ||
        item.value ||
        item.total ||
        0
    ),
  }));

  const chartSlides = [
    <ChartCard title="Asset Mix" subtitle="Current portfolio allocation">
      <div style={assetMixWrapStyle}>
        <div style={donutShellStyle}>
          <SafeResponsiveContainer>
            <PieChart>
              <ChartDefs />

              <Pie
                data={allocationData}
                innerRadius={64}
                outerRadius={92}
                paddingAngle={4}
                dataKey="value"
                stroke="rgba(2,6,23,0.96)"
                strokeWidth={5}
                isAnimationActive={true}
                animationDuration={850}
              >
                {allocationData.map((entry, index) => (
                  <Cell key={index} fill={entry.gradient} />
                ))}
              </Pie>

              <Tooltip content={<AssetTooltip />} cursor={false} />
            </PieChart>
          </SafeResponsiveContainer>
        </div>

        <AssetMixPills data={allocationData} />
      </div>
    </ChartCard>,

    <ChartCard title="Value Snapshot" subtitle="Invested capital vs current value">
      <div style={valueChartWrapStyle}>
        <SafeResponsiveContainer>
          <BarChart
            data={valueData}
            margin={{ top: 22, right: 12, left: -12, bottom: 0 }}
            barCategoryGap="42%"
          >
            <defs>
              <linearGradient id="investedBarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A5B4FC" />
                <stop offset="45%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4338CA" />
              </linearGradient>

              <linearGradient id="currentBarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="45%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="rgba(148,163,184,0.075)" vertical={false} />

            <XAxis
              dataKey="name"
              tick={{ fill: colors.textMuted, fontSize: 11, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
              dy={4}
            />

            <YAxis
              tickFormatter={formatCompactCurrency}
              tick={{ fill: colors.textMuted, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={42}
            />

            <Tooltip
              content={<GlassTooltip />}
              cursor={{ fill: "rgba(59,130,246,0.035)" }}
              wrapperStyle={{ outline: "none" }}
            />

            <Bar dataKey="value" radius={[14, 14, 5, 5]} maxBarSize={52}>
              {valueData.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}

              <LabelList
                dataKey="value"
                position="top"
                formatter={formatCompactCurrency}
                style={{
                  fill: colors.textSecondary,
                  fontSize: 10,
                  fontWeight: 800,
                }}
              />
            </Bar>
          </BarChart>
        </SafeResponsiveContainer>
      </div>
    </ChartCard>,

    <ChartCard title={`${goalName} Progress`} subtitle="Long-term goal completion">
      <div style={goalRingWrapStyle}>
        <SafeResponsiveContainer>
          <RadialBarChart
            innerRadius="74%"
            outerRadius="100%"
            data={[{ name: "Progress", value: progressValue }]}
            startAngle={90}
            endAngle={-270}
          >
            <defs>
              <linearGradient id="goalGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="48%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>

            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />

            <RadialBar
              background={{ fill: "rgba(148,163,184,0.10)" }}
              dataKey="value"
              cornerRadius={24}
              fill="url(#goalGradient)"
              isAnimationActive={true}
              animationDuration={900}
            />
          </RadialBarChart>
        </SafeResponsiveContainer>

        <div style={goalCenterStyle}>
          <span style={goalLabelStyle}>Goal Progress</span>
          <strong style={goalPercentStyle}>{progressValue.toFixed(2)}%</strong>
          <span style={goalCompletedStyle}>Completed</span>
        </div>
      </div>
    </ChartCard>,

    <ChartCard title="Investment Timeline" subtitle="Cumulative invested capital">
      <div style={timelineChartWrapStyle}>
        <SafeResponsiveContainer>
          <AreaChart
            data={timelineData}
            margin={{ top: 18, right: 16, left: -8, bottom: 6 }}
          >
            <defs>
              <linearGradient id="timelineFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.34} />
                <stop offset="45%" stopColor="#2563EB" stopOpacity={0.14} />
                <stop offset="100%" stopColor="#020617" stopOpacity={0.01} />
              </linearGradient>

              <filter id="timelineGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="timelineDotGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.2" result="dotBlur" />
                <feMerge>
                  <feMergeNode in="dotBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <CartesianGrid
              stroke="rgba(148,163,184,0.075)"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fill: colors.textMuted, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              dy={4}
            />

            <YAxis
              tickFormatter={formatCompactCurrency}
              tick={{ fill: colors.textMuted, fontSize: 10, fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={42}
            />

            <Tooltip
              content={<GlassTooltip />}
              cursor={{ stroke: "rgba(56,189,248,0.12)", strokeWidth: 1 }}
              wrapperStyle={{ outline: "none" }}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#38BDF8"
              strokeWidth={3.2}
              fill="url(#timelineFill)"
              filter="url(#timelineGlow)"
              dot={<PremiumTimelineDot total={timelineData.length} />}
              activeDot={<PremiumTimelineActiveDot />}
              isAnimationActive={true}
              animationDuration={850}
            />
          </AreaChart>
        </SafeResponsiveContainer>
      </div>
    </ChartCard>,
  ];

  return (
    <section style={dashboardWrapperStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>Portfolio Analytics</h2>
        <p style={subtitleStyle}>
          Swipe through allocation, valuation, goal progress, and growth.
        </p>
      </div>

      <SwipeCarousel items={chartSlides} />
    </section>
  );
}

function SafeResponsiveContainer({ children }) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;

      const width = Math.floor(entry.contentRect.width);
      const height = Math.floor(entry.contentRect.height);

      if (width > 0 && height > 0) {
        setSize((previous) => {
          if (previous.width === width && previous.height === height) {
            return previous;
          }

          return { width, height };
        });
      }
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        minWidth: 1,
        minHeight: 1,
      }}
    >
      {size.width > 0 && size.height > 0 ? (
        <ResponsiveContainer width={size.width} height={size.height}>
          {children}
        </ResponsiveContainer>
      ) : null}
    </div>
  );
}

function ChartDefs() {
  return (
    <defs>
      <linearGradient id="niftyGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="42%" stopColor="#2F80ED" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>

      <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBBF24" />
        <stop offset="52%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>

      <linearGradient id="midcapGradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="55%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
    </defs>
  );
}

function AssetMixPills({ data }) {
  return (
    <div style={assetPillsWrapStyle}>
      {data.map((item) => (
        <div
          key={item.name}
          style={{
            ...assetPillStyle,
            borderColor: getSoftBorder(item.name),
            boxShadow: getPillShadow(item.name),
          }}
        >
          <span
            style={{
              ...assetPillDotStyle,
              background: getSolidColor(item.name),
              boxShadow: `0 0 9px ${getSolidColor(item.name)}`,
            }}
          />

          <span
            style={{
              ...assetPillTextStyle,
              color: getSolidColor(item.name),
            }}
          >
            {shortAssetName(item.name)}
          </span>

          <strong
            style={{
              ...assetPillValueStyle,
              color: getSolidColor(item.name),
            }}
          >
            {Number(item.value || 0).toFixed(1)}%
          </strong>
        </div>
      ))}
    </div>
  );
}

function shortAssetName(name) {
  if (name === "Nifty 50") return "Nifty";
  if (name === "Gold ETF") return "Gold";
  if (name === "Mid-cap") return "Mid-cap";
  return name;
}

function getSolidColor(name) {
  if (name === "Nifty 50") return "#3B82F6";
  if (name === "Gold ETF") return "#FBBF24";
  if (name === "Mid-cap") return "#A855F7";
  return "#94A3B8";
}

function getSoftBorder(name) {
  if (name === "Nifty 50") return "rgba(59,130,246,0.48)";
  if (name === "Gold ETF") return "rgba(251,191,36,0.46)";
  if (name === "Mid-cap") return "rgba(168,85,247,0.48)";
  return "rgba(148,163,184,0.28)";
}

function getPillShadow(name) {
  if (name === "Nifty 50") {
    return `
      inset 0 1px 0 rgba(147,197,253,0.26),
      0 0 16px rgba(37,99,235,0.16)
    `;
  }

  if (name === "Gold ETF") {
    return `
      inset 0 1px 0 rgba(253,230,138,0.28),
      0 0 16px rgba(251,191,36,0.14)
    `;
  }

  if (name === "Mid-cap") {
    return `
      inset 0 1px 0 rgba(216,180,254,0.28),
      0 0 16px rgba(168,85,247,0.16)
    `;
  }

  return "inset 0 1px 0 rgba(255,255,255,0.08)";
}

function AssetTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;

  const item = payload[0]?.payload;

  return (
    <div style={tooltipStyle}>
      <div style={tooltipRowStyle}>
        <span>{item.name}</span>
        <strong>{Number(item.value || 0).toFixed(2)}%</strong>
      </div>
    </div>
  );
}

function GlassTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;

  const item = payload[0];
  const value = Number(item.value || 0);

  const tooltipLabel = label || item.payload?.name || "Value";
  const dotColor =
    tooltipLabel === "Current" ? chartTheme.gold : chartTheme.investedGlow;

  return (
    <div style={premiumMiniTooltipStyle}>
      <div style={premiumTooltipHeaderStyle}>
        <span
          style={{
            ...premiumTooltipDotStyle,
            background: dotColor,
            boxShadow: `0 0 10px ${dotColor}`,
          }}
        />
        <strong style={premiumTooltipTitleStyle}>{tooltipLabel}</strong>
      </div>

      <span style={premiumTooltipLabelStyle}>Full amount</span>

      <strong
        style={{
          ...premiumTooltipValueStyle,
          color: dotColor,
        }}
      >
        {formatCurrency(value)}
      </strong>
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div style={chartCardStyle}>
      <h3 style={chartTitleStyle}>{title}</h3>
      <p style={chartSubtitleStyle}>{subtitle}</p>
      <div style={chartBodyStyle}>{children}</div>
    </div>
  );
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function formatCompactCurrency(value) {
  const number = Number(value || 0);

  if (number >= 10000000) return `₹${(number / 10000000).toFixed(1)}Cr`;
  if (number >= 100000) return `₹${(number / 100000).toFixed(1)}L`;
  if (number >= 1000) return `₹${Math.round(number / 1000)}K`;

  return `₹${number}`;
}

function formatMonth(monthString) {
  if (!monthString) return "";

  const [year, month] = monthString.split("-");
  const date = new Date(year, Number(month) - 1);

  return date.toLocaleString("en-US", {
    month: "short",
    year: "2-digit",
  });
}

function PremiumTimelineDot(props) {
  const { cx, cy, index, total } = props;

  if (typeof cx !== "number" || typeof cy !== "number") return null;

  const isLatest = index === total - 1;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={isLatest ? 4 : 3.2}
        fill="#FBBF24"
        fillOpacity={isLatest ? 0.95 : 0.58}
        stroke="#020617"
        strokeWidth={2}
        filter={isLatest ? "url(#timelineDotGlow)" : undefined}
      />

      <circle
        cx={cx}
        cy={cy}
        r={isLatest ? 1.4 : 1.1}
        fill="rgba(255,255,255,0.68)"
        fillOpacity={isLatest ? 0.75 : 0.38}
      />
    </g>
  );
}

function PremiumTimelineActiveDot(props) {
  const { cx, cy } = props;

  if (typeof cx !== "number" || typeof cy !== "number") return null;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={7}
        fill="rgba(251,191,36,0.14)"
      />

      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill="#FBBF24"
        stroke="rgba(255,255,255,0.82)"
        strokeWidth={2}
        filter="url(#timelineDotGlow)"
      />

      <circle
        cx={cx}
        cy={cy}
        r={1.6}
        fill="rgba(255,255,255,0.78)"
      />
    </g>
  );
}

const dashboardWrapperStyle = {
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
};

const subtitleStyle = {
  margin: "6px auto 0 auto",
  maxWidth: "340px",
  color: colors.textMuted,
  fontSize: "12px",
  lineHeight: 1.45,
};

const chartCardStyle = {
  width: "100%",
  height: "310px",
  boxSizing: "border-box",
  padding: "14px 14px 12px",
  borderRadius: radius.md,
  border: "1px solid rgba(148,163,184,0.22)",
  background:
    "radial-gradient(circle at top, rgba(37,99,235,0.10), transparent 42%), linear-gradient(145deg, rgba(7,12,28,0.98), rgba(2,6,23,0.98))",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
};

const chartTitleStyle = {
  margin: 0,
  textAlign: "center",
  fontSize: "19px",
  fontWeight: 850,
  letterSpacing: "-0.35px",
  lineHeight: 1.1,
  whiteSpace: "nowrap",
};

const chartSubtitleStyle = {
  margin: "5px 0 6px 0",
  textAlign: "center",
  color: colors.textMuted,
  fontSize: "12px",
  lineHeight: 1.25,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const chartBodyStyle = {
  position: "relative",
  flex: 1,
  width: "100%",
  minWidth: 0,
  minHeight: 0,
  borderRadius: radius.lg,
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const assetMixWrapStyle = {
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const donutShellStyle = {
  width: "100%",
  height: "calc(100% - 34px)",
  minWidth: 1,
  minHeight: "165px",
  maxHeight: "200px",
  margin: "0 auto",
  background:
    "radial-gradient(circle at center, rgba(37,99,235,0.10), transparent 62%)",
};

const assetPillsWrapStyle = {
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "nowrap",
  gap: "5px",
  marginTop: "8px",
  overflow: "hidden",
};

const assetPillStyle = {
  height: "25px",
  minWidth: 0,
  padding: "0 7px",
  borderRadius: "999px",
  border: "1px solid rgba(148,163,184,0.22)",
  background:
    "linear-gradient(180deg, rgba(15,23,42,0.76), rgba(2,6,23,0.92))",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "4px",
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  flex: "0 1 auto",
};

const assetPillDotStyle = {
  width: "6px",
  height: "6px",
  borderRadius: "999px",
  flexShrink: 0,
};

const assetPillTextStyle = {
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "-0.2px",
  lineHeight: 1,
};

const assetPillValueStyle = {
  fontSize: "10px",
  fontWeight: 800,
  letterSpacing: "-0.2px",
  lineHeight: 1,
};

const valueChartWrapStyle = {
  width: "100%",
  height: "100%",
  minWidth: 1,
  minHeight: 1,
  maxHeight: "220px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  paddingTop: "2px",
};

const timelineChartWrapStyle = {
  width: "100%",
  height: "220px",
  minHeight: "220px",
};

const tooltipStyle = {
  padding: "10px 12px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: "rgba(2,6,23,0.88)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  color: colors.textPrimary,
  boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
};

const premiumMiniTooltipStyle = {
  minWidth: "112px",
  padding: "8px 10px",
  borderRadius: "13px",
  border: "1px solid rgba(148,163,184,0.24)",
  background:
    "linear-gradient(180deg, rgba(15,23,42,0.96), rgba(2,6,23,0.97))",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  color: colors.textPrimary,
  boxShadow: `
    0 12px 26px rgba(0,0,0,0.34),
    inset 0 1px 0 rgba(255,255,255,0.06)
  `,
};

const premiumTooltipHeaderStyle = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  marginBottom: "6px",
};

const premiumTooltipDotStyle = {
  width: "6px",
  height: "6px",
  borderRadius: "999px",
  flexShrink: 0,
};

const premiumTooltipTitleStyle = {
  fontSize: "11px",
  fontWeight: 800,
  letterSpacing: "-0.1px",
};

const premiumTooltipLabelStyle = {
  display: "block",
  color: colors.textMuted,
  fontSize: "9px",
  fontWeight: 600,
  marginBottom: "3px",
};

const premiumTooltipValueStyle = {
  display: "block",
  fontSize: "15px",
  fontWeight: 900,
  letterSpacing: "-0.3px",
  lineHeight: 1.1,
};

const tooltipRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  gap: "16px",
  fontSize: "12px",
};

const goalRingWrapStyle = {
  position: "relative",
  width: "100%",
  height: "100%",
  minWidth: 1,
  minHeight: 1,
  maxHeight: "225px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background:
    "radial-gradient(circle at center, rgba(37,99,235,0.16), transparent 55%)",
  borderRadius: radius.lg,
};

const goalCenterStyle = {
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
};

const goalLabelStyle = {
  color: colors.textMuted,
  fontSize: "11px",
  marginBottom: "7px",
};

const goalPercentStyle = {
  color: colors.textPrimary,
  fontSize: "32px",
  fontWeight: 800,
  lineHeight: 1,
};

const goalCompletedStyle = {
  marginTop: "8px",
  color: colors.textMuted,
  fontSize: "13px",
};

export default DashboardCharts;