import { colors, radius, shadows } from "../styles/theme";

function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={titleStyle}>{title}</h3>

        <p style={messageStyle}>{message}</p>

        <div style={buttonRowStyle}>
          <button onClick={onCancel} style={cancelButtonStyle}>
            {cancelText}
          </button>

          <button onClick={onConfirm} style={confirmButtonStyle}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(2, 6, 23, 0.74)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  zIndex: 9998,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "18px",
};

const modalStyle = {
  width: "100%",
  maxWidth: "330px",
  padding: "18px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background:
    "linear-gradient(180deg, rgba(15,23,42,0.98), rgba(7,12,28,0.98))",
  boxShadow: shadows.card,
  boxSizing: "border-box",
};

const titleStyle = {
  margin: 0,
  color: colors.textPrimary,
  fontSize: "18px",
  fontWeight: 850,
  letterSpacing: "-0.35px",
  lineHeight: 1.15,
  textAlign: "center",
};

const messageStyle = {
  margin: "10px auto 16px auto",
  maxWidth: "270px",
  color: colors.textMuted,
  fontSize: "12.5px",
  lineHeight: 1.5,
  textAlign: "center",
};

const buttonRowStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
};

const cancelButtonStyle = {
  minHeight: "38px",
  padding: "9px 12px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  cursor: "pointer",
  fontWeight: 750,
  fontSize: "12px",
};

const confirmButtonStyle = {
  minHeight: "38px",
  padding: "9px 12px",
  borderRadius: radius.md,
  border: "none",
  background: "rgba(239, 68, 68, 0.92)",
  color: "white",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: "12px",
};

export default ConfirmModal;