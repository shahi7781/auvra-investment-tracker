import { colors, radius, ui } from "../styles/theme";
import SwipeCarousel from "./SwipeCarousel";

function ActualInvestmentForm({
  actualInvestment,
  handleActualChange,
  handleSaveEntry,
  handleDeleteEntry,
  savedEntryExists,
  primaryButtonStyle,
  dangerButtonStyle,
  sectionStyle,
}) {
  return (
    <section
      style={{
        ...sectionStyle,
        paddingBottom: "10px",
      }}
    >
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Enter Actual Investment</h2>
        <p style={ui.sectionSubtitle()}>
          Swipe through each asset and enter actual amount with NAV or price.
        </p>
      </div>

      <SwipeCarousel
        items={[
          <AssetInputGroup title="Nifty 50">
            <InputBox
              label="Investment Amount (₹)"
              name="niftyAmount"
              value={actualInvestment.niftyAmount}
              onChange={handleActualChange}
            />

            <InputBox
              label="NAV at Purchase (₹)"
              name="niftyNav"
              value={actualInvestment.niftyNav}
              onChange={handleActualChange}
            />
          </AssetInputGroup>,

          <AssetInputGroup title="Gold ETF">
            <InputBox
              label="Investment Amount (₹)"
              name="goldAmount"
              value={actualInvestment.goldAmount}
              onChange={handleActualChange}
            />

            <InputBox
              label="ETF Price at Purchase (₹)"
              name="goldNav"
              value={actualInvestment.goldNav}
              onChange={handleActualChange}
            />
          </AssetInputGroup>,

          <AssetInputGroup title="Mid-cap">
            <InputBox
              label="Investment Amount (₹)"
              name="midcapAmount"
              value={actualInvestment.midcapAmount}
              onChange={handleActualChange}
            />

            <InputBox
              label="NAV at Purchase (₹)"
              name="midcapNav"
              value={actualInvestment.midcapNav}
              onChange={handleActualChange}
            />
          </AssetInputGroup>,
        ]}
      />

      <div
        style={{
          ...ui.innerCard(true),
          marginTop: "10px",
          padding: "12px",
        }}
      >
        <label
          style={{
            display: "block",
            marginBottom: "6px",
            fontSize: "12px",
            color: colors.textMuted,
            fontWeight: 650,
            textAlign: "center",
          }}
        >
          Notes / Remarks
        </label>

        <textarea
          name="notes"
          value={actualInvestment.notes}
          onChange={handleActualChange}
          placeholder="Optional notes about this month’s investment activity"
          style={{
            width: "100%",
            minHeight: "58px",
            padding: "10px 12px",
            borderRadius: radius.md,
            border: `1px solid ${colors.border}`,
            background: colors.cardBg,
            color: colors.textPrimary,
            fontSize: "12px",
            lineHeight: 1.45,
            fontFamily: "'Inter', sans-serif",
            resize: "none",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div
        style={{
          ...buttonRowStyle,
          gridTemplateColumns: savedEntryExists
            ? "repeat(2, minmax(0, 1fr))"
            : "minmax(0, 1fr)",
          maxWidth: savedEntryExists ? "90%" : "160px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <button
          onClick={handleSaveEntry}
          style={{
            ...primaryButtonStyle,
            marginTop: 0,
            padding: "10px 14px",
            minHeight: "40px",
            fontSize: "12px",
          }}
        >
          {savedEntryExists ? "Update Entry" : "Save Entry"}
        </button>

        {savedEntryExists && (
          <button
            onClick={handleDeleteEntry}
            style={{
              ...dangerButtonStyle,
              marginTop: 0,
              padding: "10px 14px",
              minHeight: "40px",
              fontSize: "12px",
            }}
          >
            Delete Entry
          </button>
        )}
      </div>
    </section>
  );
}

function AssetInputGroup({ title, children }) {
  return (
    <div
      style={{
        ...ui.innerCard(true),
        padding: "14px",
        display: "grid",
        gap: "12px",
      }}
    >
      <h3
        style={{
          margin: 0,
          fontSize: "16px",
          fontWeight: 850,
          letterSpacing: "-0.25px",
          color: colors.textPrimary,
        }}
      >
        {title}
      </h3>

      {children}
    </div>
  );
}

function InputBox({ label, name, value, onChange }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      <label
        style={{
          fontSize: "12px",
          marginBottom: "6px",
          color: colors.textMuted,
          fontWeight: 500,
        }}
      >
        {label}
      </label>

      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={label}
        style={{
          padding: "12px 14px",
          minHeight: "42px",
          borderRadius: radius.md,
          border: `1px solid ${colors.border}`,
          background: colors.cardBgSoft,
          color: colors.textPrimary,
          fontSize: "12px",
          fontFamily: "'Inter', sans-serif",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

const buttonRowStyle = {
  display: "grid",
  gap: "10px",
  marginTop: "10px",
};

export default ActualInvestmentForm;