import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { formatCurrency } from "../engine/planEngine";
import { colors, radius, ui } from "../styles/theme";
import ExpandableSection from "./ExpandableSection";
import { useIsMobile } from "../hooks/useIsMobile";

function SavedEntriesTable({
  monthlyEntries,
  sectionStyle,
  tableHeaderStyle,
  tableCellStyle,
  formatMonth,
}) {
  const isMobile = useIsMobile();
  const entries = Object.values(monthlyEntries).sort((a, b) =>
    a.month.localeCompare(b.month)
  );

  return (
    <section style={sectionStyle}>
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Saved Monthly Entries</h2>
        <p style={ui.sectionSubtitle()}>
          Review and expand previously saved monthly records.
        </p>
      </div>

      <ExpandableSection
        title="View saved entries"
        count={entries.length}
        accent={colors.blue}
      >
        {entries.length === 0 ? (
          <p style={{ color: colors.textMuted }}>No saved entries yet.</p>
        ) : isMobile ? (
          <div style={savedEntriesListStyle}>
            {entries.map((entry) => (
              <SavedEntryAccordion
                key={entry.month}
                entry={entry}
                formatMonth={formatMonth}
              />
            ))}
          </div>
        ) : (
          <div style={{ overflowX: "auto", marginTop: "10px" }}>
            <table style={tableStyle}>
              <thead><tr><th style={tableHeaderStyle}>Month</th><th style={tableHeaderStyle}>Phase</th><th style={tableHeaderStyle}>Planned</th><th style={tableHeaderStyle}>Actual</th><th style={tableHeaderStyle}>Difference</th><th style={tableHeaderStyle}>Status</th></tr></thead>
              <tbody>{entries.map((entry) => { const actualTotal = getActualTotal(entry); const plannedTotal = Number(entry.planned?.total || 0); const difference = actualTotal - plannedTotal; const status = entry.comparison?.total?.status || "Unknown"; return (<tr key={entry.month}><td style={tableCellStyle}><strong style={{ color: colors.textPrimary }}>{formatMonth(entry.month)}</strong></td><td style={tableCellStyle}>{entry.phaseName}</td><td style={tableCellStyle}>{formatCurrency(plannedTotal)}</td><td style={tableCellStyle}>{formatCurrency(actualTotal)}</td><td style={{ ...tableCellStyle, color: difference >= 0 ? colors.green : colors.red, fontWeight: 700 }}>{formatCurrency(difference)}</td><td style={tableCellStyle}><span style={getStatusStyle(status)}>{status}</span></td></tr>); })}</tbody>
            </table>
          </div>
        )}
      </ExpandableSection>
    </section>
  );
}

function SavedEntryAccordion({ entry, formatMonth }) {
  const [isOpen, setIsOpen] = useState(false);

  const actualTotal = getActualTotal(entry);
  const plannedTotal = Number(entry.planned?.total || 0);
  const difference = actualTotal - plannedTotal;
  const status = entry.comparison?.total?.status || "Unknown";

  return (
    <article style={savedEntryAccordionStyle}>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        style={savedEntryButtonStyle}
        aria-expanded={isOpen}
      >
        <div style={savedEntryTitleBlockStyle}>
          <strong style={savedEntryMonthStyle}>{formatMonth(entry.month)}</strong>
          <span style={savedEntryPhaseStyle}>{entry.phaseName}</span>
        </div>

        <div style={savedEntryRightStyle}>
          <span style={getCompactStatusStyle(status)}>{status}</span>
          <ChevronDown size={16} style={getChevronStyle(isOpen)} />
        </div>
      </button>

      {isOpen && (
        <div style={savedEntryDetailsStyle}>
          <div style={savedEntryGridStyle}>
            <DetailItem label="Planned" value={formatCurrency(plannedTotal)} />
            <DetailItem label="Actual" value={formatCurrency(actualTotal)} />
            <DetailItem
              label="Difference"
              value={formatCurrency(difference)}
              color={difference >= 0 ? colors.green : colors.red}
            />
            <DetailItem label="Saved" value={formatSavedDate(entry.savedAt)} />
          </div>

          {entry.notes && (
            <div style={notesBlockStyle}>
              <span style={detailLabelStyle}>Notes</span>
              <p style={notesTextStyle}>{entry.notes}</p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function DetailItem({ label, value, color = colors.textPrimary }) {
  return (
    <div>
      <div style={detailLabelStyle}>{label}</div>
      <div style={{ ...detailValueStyle, color }}>{value}</div>
    </div>
  );
}

function formatSavedDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getActualTotal(entry) {
  return (
    Number(entry.actual?.nifty?.amount || 0) +
    Number(entry.actual?.gold?.amount || 0) +
    Number(entry.actual?.midcap?.amount || 0)
  );
}

function getStatusStyle(status) {
  const base = {
    display: "inline-flex",
    padding: "5px 10px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 700,
  };

  if (status === "On Track") {
    return {
      ...base,
      background: "rgba(34, 197, 94, 0.12)",
      color: colors.green,
    };
  }

  if (status === "Shortfall") {
    return {
      ...base,
      background: "rgba(239, 68, 68, 0.12)",
      color: colors.red,
    };
  }

  if (status === "Extra Invested") {
    return {
      ...base,
      background: "rgba(245, 158, 11, 0.12)",
      color: colors.amber,
    };
  }

  return {
    ...base,
    background: "rgba(148, 163, 184, 0.12)",
    color: colors.textMuted,
  };
}

const savedEntriesListStyle = {
  display: "grid",
  gap: "8px",
  marginTop: "10px",
};

const savedEntryAccordionStyle = {
  border: `1px solid ${colors.border}`,
  borderRadius: radius.md,
  background:
    "linear-gradient(180deg, rgba(17,24,39,0.86), rgba(8,13,28,0.94))",
  overflow: "hidden",
};

const savedEntryButtonStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "none",
  background: "transparent",
  color: colors.textPrimary,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "10px",
  cursor: "pointer",
  fontFamily: "inherit",
  textAlign: "left",
};

const savedEntryTitleBlockStyle = {
  minWidth: 0,
};

const savedEntryMonthStyle = {
  display: "block",
  fontSize: "14px",
  fontWeight: 850,
  letterSpacing: "-0.2px",
  color: colors.textPrimary,
};

const savedEntryPhaseStyle = {
  display: "block",
  marginTop: "2px",
  fontSize: "11px",
  color: colors.textMuted,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const savedEntryRightStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  flexShrink: 0,
};

const savedEntryDetailsStyle = {
  padding: "10px 12px 12px",
  borderTop: `1px solid rgba(148, 163, 184, 0.12)`,
  background: "rgba(2, 6, 23, 0.18)",
};

const savedEntryGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "9px 12px",
};

const detailLabelStyle = {
  fontSize: "10.5px",
  color: colors.textMuted,
  fontWeight: 650,
  marginBottom: "3px",
};

const detailValueStyle = {
  fontSize: "13px",
  fontWeight: 800,
  color: colors.textPrimary,
};

const notesBlockStyle = {
  marginTop: "10px",
  paddingTop: "8px",
  borderTop: `1px solid rgba(148, 163, 184, 0.10)`,
};

const notesTextStyle = {
  margin: 0,
  color: colors.textSecondary,
  fontSize: "12px",
  lineHeight: 1.45,
};

const getChevronStyle = (isOpen) => ({
  color: colors.textMuted,
  flexShrink: 0,
  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
  transition: "transform 160ms ease",
});

const getCompactStatusStyle = (status) => ({
  ...getStatusStyle(status),
  padding: "4px 8px",
  fontSize: "10.5px",
  fontWeight: 800,
});

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: 0,
  minWidth: "640px",
  border: `1px solid ${colors.border}`,
  borderRadius: radius.md,
  overflow: "hidden",
};

export default SavedEntriesTable;