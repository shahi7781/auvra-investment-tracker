import { createContext, useContext, useState } from "react";
import { colors, radius } from "../styles/theme";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function showToast(message, type = "success") {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, 2500);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: "18px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,

            padding: "7px 12px",
            minHeight: "32px",

            borderRadius: "14px",

            background:
              toast.type === "error"
                ? "rgba(239, 68, 68, 0.14)"
                : "rgba(34, 197, 94, 0.14)",

            border:
              toast.type === "error"
                ? "1px solid rgba(239, 68, 68, 0.35)"
                : "1px solid rgba(34, 197, 94, 0.35)",

            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",

            color:
              toast.type === "error"
                ? "#ff8a8a"
                : "#7dffb3",

            fontSize: "11px",
            fontWeight: 400,
            lineHeight: 1.2,
            whiteSpace: "normal",

            boxShadow: "0 10px 25px rgba(0,0,0,0.22)",

            width: "fit-content",
            maxWidth: "240px",
            textAlign: "center",

            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}