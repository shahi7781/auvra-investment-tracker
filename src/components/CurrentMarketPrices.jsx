import { useState } from "react";
import { Pencil, Check } from "lucide-react";
import { colors, radius, ui } from "../styles/theme";

function CurrentMarketPrices({
  currentPrices,
  handleCurrentPriceChange,
  sectionStyle,
}) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <section
      style={{
        ...sectionStyle,
        position: "relative",
      }}
    >
      <button
        type="button"
        onClick={() => setIsEditing(!isEditing)}
        style={editButtonStyle}
        aria-label={isEditing ? "Save market prices" : "Edit market prices"}
        title={isEditing ? "Done" : "Edit"}
      >
        {isEditing ? <Check size={16} /> : <Pencil size={16} />}
      </button>

      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Current Market Prices</h2>
        <p style={ui.sectionSubtitle()}>
          Latest NAV or price used to value your portfolio.
        </p>
      </div>

      {!isEditing ? (
        <>
          <div style={priceGridStyle}>
            <PricePill label="Nifty" value={currentPrices.nifty} />
            <PricePill label="Gold ETF" value={currentPrices.gold} />
            <PricePill label="Mid-cap" value={currentPrices.midcap} />
          </div>

          <p style={updatedTextStyle}>
            Last updated: {formatDateTime(currentPrices.updatedAt)}
          </p>
        </>
      ) : (
        <div style={inputGridStyle}>
          <InputBox
            label="Current Nifty NAV (₹)"
            name="nifty"
            value={currentPrices.nifty}
            onChange={handleCurrentPriceChange}
          />

          <InputBox
            label="Current Gold ETF Price (₹)"
            name="gold"
            value={currentPrices.gold}
            onChange={handleCurrentPriceChange}
          />

          <InputBox
            label="Current Mid-cap NAV (₹)"
            name="midcap"
            value={currentPrices.midcap}
            onChange={handleCurrentPriceChange}
          />
        </div>
      )}
    </section>
  );
}

function PricePill({ label, value }) {
  return (
    <div style={pillStyle}>
      <span style={pillLabelStyle}>{label}</span>
      <strong style={pillValueStyle}>₹{Number(value || 0).toLocaleString("en-IN")}</strong>
    </div>
  );
}

function InputBox({ label, name, value, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <label style={labelStyle}>{label}</label>

      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={label}
        style={inputStyle}
      />
    </div>
  );
}

function formatDateTime(value) {
  if (!value) return "Not updated yet";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const editButtonStyle = {
  position: "absolute",
  top: "14px",
  right: "14px",
  width: "34px",
  height: "34px",
  padding: 0,
  borderRadius: "999px",
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const priceGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "10px",
  marginTop: "14px",
};

const pillStyle = {
  padding: "12px 14px",
  minHeight: "50px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
};

const pillLabelStyle = {
  color: colors.textMuted,
  fontSize: "12px",
  fontWeight: 600,
  flexShrink: 0,
};

const pillValueStyle = {
  color: colors.textPrimary,
  fontSize: "16px",
  fontWeight: 800,
  textAlign: "right",
};

const inputGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "10px",
  marginTop: "12px",
};

const labelStyle = {
  fontSize: "12px",
  marginBottom: "5px",
  color: colors.textMuted,
  fontWeight: 650,
};

const inputStyle = {
  padding: "10px 12px",
  minHeight: "40px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  fontSize: "13px",
  fontFamily: "'Inter', sans-serif",
  boxSizing: "border-box",
};

const updatedTextStyle = {
  margin: "12px 0 0 0",
  color: colors.textMuted,
  fontSize: "10px",
  textAlign: "center",
};

export default CurrentMarketPrices;