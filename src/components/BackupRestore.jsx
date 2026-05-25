import { useRef } from "react";
import { Download, FileSpreadsheet, UploadCloud } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { useToast } from "../context/ToastContext";
import {
  createBackupData,
  downloadJsonBackup,
  validateBackupData,
} from "../utils/backupUtils";
import { exportPortfolioExcel } from "../utils/exportExcel";
import { colors, radius, ui } from "../styles/theme";

function BackupRestore({ sectionStyle }) {
  const fileInputRef = useRef();
  const { showToast } = useToast();

  const {
    monthlyEntries,
    currentPrices,
    holdings,
    portfolioValue,
    portfolioPL,
    assetAllocation,
    goalProgress,
    portfolioIntelligence,
    portfolioDispatch,
    appSettings,
  } = usePortfolio();

  function handleBackupDownload() {
    const backupData = createBackupData({
      monthlyEntries,
      currentPrices,
      appSettings,
    });
    downloadJsonBackup(backupData);
  }

  function handleExcelExport() {
    exportPortfolioExcel({
      monthlyEntries,
      currentPrices,
      holdings,
      portfolioValue,
      portfolioPL,
      assetAllocation,
      goalProgress,
      portfolioIntelligence,
      appSettings,
    });
  }

  function handleRestoreClick() {
    fileInputRef.current.click();
  }

  function handleRestoreFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);

        if (!validateBackupData(parsed)) {
          showToast("Invalid backup file.", "error");
          return;
        }

        portfolioDispatch({
          type: "RESTORE_BACKUP",
          payload: {
            monthlyEntries: parsed.data.monthlyEntries,
            currentPrices: parsed.data.currentPrices,
            appSettings: parsed.data.appSettings,
          },
        });

        localStorage.setItem(
          "investmentMonthlyEntries",
          JSON.stringify(parsed.data.monthlyEntries)
        );

        localStorage.setItem(
          "investmentCurrentPrices",
          JSON.stringify(parsed.data.currentPrices)
        );

        localStorage.setItem(
          "investmentAppSettings",
          JSON.stringify(parsed.data.appSettings)
        );

        showToast("Backup restored successfully.");
        window.location.reload();
      } catch (error) {
        console.error(error);
        showToast("Failed to restore backup.", "error");
      }
    };

    reader.readAsText(file);
  }

  return (
    <section style={sectionStyle}>
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>Data Tools</h2>
        <p style={ui.sectionSubtitle()}>
          Backup, restore, or export your portfolio data.
        </p>
      </div>

      <div style={toolGridStyle}>
        <ToolButton
          icon={<Download size={22} strokeWidth={2.4} />}
          title="Backup"
          subtitle="JSON"
          accent={colors.blue}
          onClick={handleBackupDownload}
        />

        <ToolButton
          icon={<FileSpreadsheet size={22} strokeWidth={2.4} />}
          title="Excel"
          subtitle="Report"
          accent={colors.green}
          onClick={handleExcelExport}
        />

        <ToolButton
          icon={<UploadCloud size={22} strokeWidth={2.4} />}
          title="Restore"
          subtitle="Import"
          accent={colors.amber}
          onClick={handleRestoreClick}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleRestoreFile}
          style={{ display: "none" }}
        />
      </div>
    </section>
  );
}

function ToolButton({ icon, title, subtitle, accent, onClick }) {
  return (
    <button onClick={onClick} style={toolButtonStyle}>
      <span
        style={{
          ...iconWrapStyle,
          background: `${accent}1F`,
          color: accent,
          border: `1px solid ${accent}55`,
          boxShadow: `0 0 18px ${accent}22`,
        }}
      >
        {icon}
      </span>

      <strong style={buttonTitleStyle}>{title}</strong>
      <small style={buttonSubtitleStyle}>{subtitle}</small>
    </button>
  );
}

const headerStyle = {
  textAlign: "center",
  marginBottom: "16px",
};

const titleStyle = {
  margin: 0,
  fontSize: "22px",
  fontWeight: 700,
};

const subtitleStyle = {
  margin: "6px auto 0 auto",
  maxWidth: "420px",
  color: colors.textMuted,
  fontSize: "14px",
  lineHeight: 1.5,
};

const toolGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "8px",
  marginTop: "12px",
};

const toolButtonStyle = {
  padding: "12px 6px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  cursor: "pointer",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  minHeight: "82px",
};

const iconWrapStyle = {
  width: "34px",
  height: "34px",
  borderRadius: "11px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

const buttonTitleStyle = {
  fontSize: "12.5px",
  fontWeight: 850,
};

const buttonSubtitleStyle = {
  color: colors.textMuted,
  fontSize: "10.5px",
  fontWeight: 600,
};

export default BackupRestore;