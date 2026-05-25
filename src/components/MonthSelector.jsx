import { colors, radius } from "../styles/theme";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function MonthSelector({ selectedMonth, setSelectedMonth }) {
  const [year, month] = selectedMonth.split("-").map(Number);

  function changeMonth(direction) {
    const date = new Date(year, month - 1 + direction);
    const newYear = date.getFullYear();
    const newMonth = String(date.getMonth() + 1).padStart(2, "0");
    setSelectedMonth(`${newYear}-${newMonth}`);
  }

  return (
    <div style={wrapperStyle}>
      <button style={arrowButtonStyle} onClick={() => changeMonth(-1)}>
        ‹
      </button>

      <div style={monthBoxStyle}>
        <strong>{months[month - 1]} {year}</strong>
      </div>

      <button style={arrowButtonStyle} onClick={() => changeMonth(1)}>
        ›
      </button>
    </div>
  );
}

const wrapperStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  width: "100%",
  maxWidth: "220px",
};

const monthBoxStyle = {
  flex: 1,
  height: "36px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "13.5px",
  fontWeight: 750,
};

const arrowButtonStyle = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  fontSize: "17px",
  cursor: "pointer",
  fontWeight: 800,
};

export default MonthSelector;