import React from "react";
import { BarChart3, Wallet, Target, SlidersHorizontal } from "lucide-react";
import { colors, radius } from "../styles/theme";

const tabs = [
  { key: "dashboard", label: "Dashboard", icon: BarChart3 },
  { key: "invest", label: "Invest", icon: Wallet },
  { key: "plan", label: "Plan", icon: Target },
  { key: "tools", label: "Tools", icon: SlidersHorizontal },
];

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav
      style={{
        position: "fixed",
        left: "50%",
        bottom: "calc(8px + env(safe-area-inset-bottom))",
        transform: "translateX(-50%)",
        width: "calc(100% - 36px)",
        maxWidth: "398px",
        padding: "7px",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "5px",
        border: `1px solid ${colors.border}`,
        borderRadius: "14px",
        background: "rgba(8, 13, 29, 0.96)",
        backdropFilter: "blur(18px)",
        boxShadow: "0 18px 55px rgba(0,0,0,.48)",
        zIndex: 1000,
      }}
    >
      {tabs.map(({ key, label, icon: Icon }) => {
        const active = activeTab === key;
        return (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            style={{
              minWidth: 0,
              minHeight: "50px",
              border: "none",
              borderRadius: "14px",
              background: active
                ? "linear-gradient(180deg, rgba(37,99,235,.72), rgba(30,64,175,.64))"
                : "transparent",
              color: active ? colors.textPrimary : colors.textMuted,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
              fontWeight: 800,
              fontSize: "10px",
              cursor: "pointer",
              boxShadow: active ? "inset 0 0 0 1px rgba(96,165,250,.35)" : "none",
            }}
          >
            <Icon size={18} strokeWidth={2.2} />
            <span style={{ lineHeight: 1 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}