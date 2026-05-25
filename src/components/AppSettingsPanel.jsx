import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Check, X, ChevronDown } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { colors, radius, ui } from "../styles/theme";
import { useToast } from "../context/ToastContext";
import ConfirmModal from "./ConfirmModal";

function formatMonth(monthString) {
  if (!monthString) return "Not Set";

  const [year, month] = monthString.split("-");

  const date = new Date(year, month - 1);

  return date.toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
  if (!value) return "Not saved yet";

  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function AppSettingsPanel({ sectionStyle }) {
  const { appSettings, setAppSettings } = usePortfolio();

  const [activeTab, setActiveTab] = useState("goal");
  const [draftSettings, setDraftSettings] = useState(appSettings);
  const [editingGoal, setEditingGoal] = useState(false);
  const [editingPhaseIndex, setEditingPhaseIndex] = useState(null);
  const [validationError, setValidationError] = useState("");
  const [deletePhaseIndex, setDeletePhaseIndex] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    setDraftSettings(appSettings);
  }, [appSettings]);

  function handleGoalChange(e) {
    setDraftSettings({
      ...draftSettings,
      goal: {
        ...draftSettings.goal,
        [e.target.name]:
          e.target.type === "number" ? Number(e.target.value) : e.target.value,
      },
    });
  }

  function handlePhaseChange(index, field, value) {
    const updatedPhases = [...draftSettings.investmentPlan.phases];

    updatedPhases[index] = {
      ...updatedPhases[index],
      [field]: field === "monthlySip" ? Number(value) : value,
    };

    setDraftSettings({
      ...draftSettings,
      investmentPlan: {
        ...draftSettings.investmentPlan,
        phases: updatedPhases,
      },
    });
  }

  function handleAllocationChange(index, asset, value) {
    const updatedPhases = [...draftSettings.investmentPlan.phases];

    updatedPhases[index] = {
      ...updatedPhases[index],
      allocation: {
        ...updatedPhases[index].allocation,
        [asset]: Number(value),
      },
    };

    setDraftSettings({
      ...draftSettings,
      investmentPlan: {
        ...draftSettings.investmentPlan,
        phases: updatedPhases,
      },
    });
  }

  function validateGoal(settings) {
    if (!settings.goal.name.trim()) {
      return "Goal name cannot be empty.";
    }

    if (!settings.goal.targetAmount || Number(settings.goal.targetAmount) <= 0) {
      return "Target amount must be greater than 0.";
    }

    if (
      !settings.goal.expectedAnnualReturn ||
      Number(settings.goal.expectedAnnualReturn) < 1
    ) {
      return "Expected annual return should be at least 1%.";
    }

    return "";
  }

  function validatePhase(phase) {
    const allocationTotal =
      Number(phase.allocation.nifty || 0) +
      Number(phase.allocation.gold || 0) +
      Number(phase.allocation.midcap || 0);

    if (!phase.name.trim()) {
      return "Phase name cannot be empty.";
    }

    if (!phase.monthlySip || Number(phase.monthlySip) <= 0) {
      return "Monthly SIP must be greater than 0.";
    }

    if (allocationTotal !== 100) {
      return `Allocation total is ${allocationTotal}%. It should be 100%.`;
    }

    if (phase.from && phase.to && phase.from > phase.to) {
      return "End month cannot be before start month.";
    }

    return "";
  }  

  function saveSettings() {
    if (editingGoal) {
      const error = validateGoal(draftSettings);

      if (error) {
        setValidationError(error);
        return;
      }
    }

    if (editingPhaseIndex !== null) {
      const activePhase = draftSettings.investmentPlan.phases[editingPhaseIndex];
      const error = validatePhase(activePhase);

      if (error) {
        setValidationError(error);
        return;
      }
    }

    setValidationError("");
    
    setAppSettings({
      ...draftSettings,
      updatedAt: new Date().toISOString(),
    });

    setEditingGoal(false);
    setEditingPhaseIndex(null);
    showToast("Settings saved successfully.");
  }

  function cancelChanges() {
    setValidationError("");
    setDraftSettings(appSettings);
    setEditingGoal(false);
    setEditingPhaseIndex(null);
  }

  function addNewPhase() {
    const phases = draftSettings.investmentPlan.phases;
    const lastPhase = phases[phases.length - 1];

    const newPhase = {
      name: "New Phase",
      from: lastPhase?.to || "2036-05",
      to: "2037-04",
      monthlySip: lastPhase?.monthlySip || 10000,
      allocation: {
        nifty: 60,
        gold: 30,
        midcap: 10,
      },
    };

    setDraftSettings({
      ...draftSettings,
      investmentPlan: {
        ...draftSettings.investmentPlan,
        phases: [...phases, newPhase],
      },
    });

    setEditingPhaseIndex(phases.length);
  }

  function requestDeletePhase(index) {
    setDeletePhaseIndex(index);
  }

  function confirmDeletePhase() {
    if (deletePhaseIndex === null) return;

    const updatedPhases = draftSettings.investmentPlan.phases.filter(
      (_, phaseIndex) => phaseIndex !== deletePhaseIndex
    );

    setDraftSettings({
      ...draftSettings,
      investmentPlan: {
        ...draftSettings.investmentPlan,
        phases: updatedPhases,
      },
    });

    setEditingPhaseIndex(null);
    setDeletePhaseIndex(null);
  }

  function cancelDeletePhase() {
    setDeletePhaseIndex(null);
  }

  return (
    <section style={sectionStyle}>
      <div style={ui.sectionHeaderBlock()}>
        <h2 style={ui.sectionTitle()}>App Settings</h2>
        <p style={ui.sectionSubtitle()}>
          Manage your goal settings and long-term investment plan.
        </p>
      </div>

      <div style={tabWrapStyle}>
        <button
          onClick={() => setActiveTab("goal")}
          style={activeTab === "goal" ? activeTabStyle : tabStyle}
        >
          Goal
        </button>

        <button
          onClick={() => setActiveTab("plan")}
          style={activeTab === "plan" ? activeTabStyle : tabStyle}
        >
          Plan
        </button>
      </div>

      <p style={lastSavedStyle}>
        Settings Last saved: {formatDateTime(appSettings.updatedAt)}
      </p>

      {validationError && (
        <div style={validationBoxStyle}>
          {validationError}
        </div>
      )}

      {activeTab === "goal" && (
        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <h3 style={panelTitleStyle}>Goal Settings</h3>

            {!editingGoal ? (
              <button
                type="button"
                onClick={() => setEditingGoal(true)}
                style={iconButtonStyle}
                aria-label="Edit goal settings"
                title="Edit"
              >
                <Pencil size={16} />
              </button>
            ) : (
              <div style={actionGroupStyle}>
                <button onClick={saveSettings} style={iconButtonStyle}>
                  <Check size={16} />
                </button>
                <button onClick={cancelChanges} style={iconButtonStyle}>
                  <X size={16} />
                </button>
              </div>
            )}
          </div>

          {!editingGoal ? (
            <div style={summaryGridStyle}>
              <InfoItem label="Goal Name" value={appSettings.goal.name} />
              <InfoItem
                label="Target Amount"
                value={`₹${Number(appSettings.goal.targetAmount).toLocaleString(
                  "en-IN"
                )}`}
              />
              <InfoItem
                label="Expected Return"
                value={`${appSettings.goal.expectedAnnualReturn}%`}
              />
            </div>
          ) : (
            <div style={gridStyle}>
              <InputBox
                label="Goal Name"
                name="name"
                type="text"
                value={draftSettings.goal.name}
                onChange={handleGoalChange}
              />
              <InputBox
                label="Target Amount"
                name="targetAmount"
                type="number"
                value={draftSettings.goal.targetAmount}
                onChange={handleGoalChange}
              />
              <InputBox
                label="Expected Annual Return (%)"
                name="expectedAnnualReturn"
                type="number"
                value={draftSettings.goal.expectedAnnualReturn}
                onChange={handleGoalChange}
              />
            </div>
          )}
        </div>
      )}

      {activeTab === "plan" && (
        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <h3 style={panelTitleStyle}>Investment Plan Phases</h3>

            <button onClick={addNewPhase} style={smallButtonStyle}>
              <Plus size={15} /> Add
            </button>
          </div>

          <div style={phaseListStyle}>
            {draftSettings.investmentPlan.phases.map((phase, index) => {
              const isEditing = editingPhaseIndex === index;
              const allocationTotal =
                Number(phase.allocation.nifty || 0) +
                Number(phase.allocation.gold || 0) +
                Number(phase.allocation.midcap || 0);

              return (
                <div key={index} style={phaseCardStyle}>
                  <div style={phaseHeaderStyle}>
                    <div>
                      <strong style={phaseNameStyle}>{phase.name}</strong>
                      <p style={phaseMetaStyle}>
                        {formatMonth(phase.from)} →{" "}
                        {formatMonth(phase.to)}
                      </p>
                    </div>

                    {!isEditing ? (
                      <button
                        onClick={() => setEditingPhaseIndex(index)}
                        style={miniButtonStyle}
                      >
                        <Pencil size={14} />
                      </button>
                    ) : (
                      <div style={actionGroupStyle}>
                        <button onClick={saveSettings} style={iconButtonStyle}>
                          <Check size={16} />
                        </button>
                        <button onClick={cancelChanges} style={iconButtonStyle}>
                          <X size={16} />
                        </button>
                        <button
                          onClick={() => requestDeletePhase(index)}
                          style={dangerIconButtonStyle}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  {!isEditing ? null : (
                    <div style={phaseEditorStyle}>
                      <InputBox
                        label="Phase Name"
                        type="text"
                        value={phase.name}
                        onChange={(e) =>
                          handlePhaseChange(index, "name", e.target.value)
                        }
                      />

                      <div style={twoColGridStyle}>
                        <InputBox
                          label="Start Month"
                          type="month"
                          value={phase.from}
                          onChange={(e) =>
                            handlePhaseChange(index, "from", e.target.value)
                          }
                        />

                        <InputBox
                          label="End Month"
                          type="month"
                          value={phase.to}
                          onChange={(e) =>
                            handlePhaseChange(index, "to", e.target.value)
                          }
                        />
                      </div>

                      <InputBox
                        label="Monthly SIP"
                        type="number"
                        value={phase.monthlySip}
                        onChange={(e) =>
                          handlePhaseChange(index, "monthlySip", e.target.value)
                        }
                      />

                      <div style={allocationGridStyle}>
                        <InputBox
                          label="Nifty %"
                          type="number"
                          value={phase.allocation.nifty}
                          onChange={(e) =>
                            handleAllocationChange(index, "nifty", e.target.value)
                          }
                        />
                        <InputBox
                          label="Gold %"
                          type="number"
                          value={phase.allocation.gold}
                          onChange={(e) =>
                            handleAllocationChange(index, "gold", e.target.value)
                          }
                        />
                        <InputBox
                          label="Mid-cap %"
                          type="number"
                          value={phase.allocation.midcap}
                          onChange={(e) =>
                            handleAllocationChange(index, "midcap", e.target.value)
                          }
                        />
                      </div>

                      {allocationTotal !== 100 && (
                        <p style={warningStyle}>
                          Allocation total is {allocationTotal}%. It should be 100%.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={deletePhaseIndex !== null}
        title="Delete phase?"
        message="This will remove the selected phase from your draft plan. Save settings afterward to apply the change."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeletePhase}
        onCancel={cancelDeletePhase}
      />

    </section>
  );
}

function InfoItem({ label, value }) {
  return (
    <div style={infoItemStyle}>
      <span style={infoLabelStyle}>{label}</span>
      <strong style={infoValueStyle}>{value}</strong>
    </div>
  );
}

function InputBox({ label, name, type, value, onChange }) {
  const isMonthInput = type === "month";

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <label style={labelStyle}>{label}</label>

      <div style={isMonthInput ? monthInputWrapStyle : undefined}>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className={isMonthInput ? "prospera-month-input" : undefined}
          style={isMonthInput ? monthInputStyle : inputStyle}
        />

        {isMonthInput && (
          <ChevronDown size={14} style={monthChevronStyle} />
        )}
      </div>
    </div>
  );
}

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const tabWrapStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
  marginTop: "12px",
};

const tabStyle = {
  padding: "10px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textMuted,
  fontWeight: 700,
  cursor: "pointer",
};

const activeTabStyle = {
  ...tabStyle,
  background: "rgba(59, 130, 246, 0.16)",
  color: colors.textPrimary,
  border: `1px solid rgba(59, 130, 246, 0.55)`,
};

const panelStyle = {
  ...ui.innerCard(true),
  marginTop: "12px",
  padding: "12px",
};

const panelHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  marginBottom: "10px",
};

const panelTitleStyle = {
  margin: 0,
  fontSize: "15px",
  fontWeight: 850,
  letterSpacing: "-0.2px",
  color: colors.textPrimary,
};

const smallButtonStyle = {
  minHeight: "32px",
  padding: "7px 10px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBg,
  color: colors.textPrimary,
  cursor: "pointer",
  fontWeight: 750,
  fontSize: "12px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "5px",
};

const actionGroupStyle = {
  display: "flex",
  gap: "5px",
  alignItems: "center",
};

const iconButtonStyle = {
  width: "32px",
  height: "32px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBg,
  color: colors.textPrimary,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const dangerIconButtonStyle = {
  ...iconButtonStyle,
  color: colors.red,
};

const miniButtonStyle = {
  ...iconButtonStyle,
  width: "30px",
  height: "30px",
};

const summaryGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "7px",
};

const infoItemStyle = {
  padding: "9px 11px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBg,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
};

const infoLabelStyle = {
  color: colors.textMuted,
  fontSize: "12px",
  fontWeight: 650,
};

const infoValueStyle = {
  color: colors.textPrimary,
  fontSize: "14px",
  fontWeight: 800,
  textAlign: "right",
};

const gridStyle = {
  display: "grid",
  gap: "12px",
};

const phaseListStyle = {
  display: "grid",
  gap: "8px",
};

const phaseCardStyle = {
  padding: "12px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBg,
};

const phaseHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: "10px",
};

const phaseNameStyle = {
  display: "block",
  fontSize: "14px",
  fontWeight: 850,
  color: colors.textPrimary,
};

const phaseMetaStyle = {
  margin: "3px 0 0 0",
  color: colors.textMuted,
  fontSize: "11.5px",
  textAlign: "left",
};

const phaseSummaryStyle = {
  marginTop: "14px",
  display: "grid",
  gap: "5px",
  color: colors.textMuted,
  fontSize: "13px",
  textAlign: "left",
  justifyItems: "start",
};

const phaseEditorStyle = {
  marginTop: "10px",
  display: "grid",
  gap: "10px",
};

const twoColGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "8px",
};

const allocationGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "6px",
};

const labelStyle = {
  fontSize: "12px",
  marginBottom: "5px",
  color: colors.textMuted,
  fontWeight: 600,
};

const inputStyle = {
  padding: "9px 10px",
  minHeight: "38px",
  borderRadius: radius.md,
  border: `1px solid ${colors.border}`,
  background: colors.cardBgSoft,
  color: colors.textPrimary,
  fontSize: "12.5px",
  fontFamily: "'Inter', sans-serif",
  width: "100%",
  boxSizing: "border-box",
};

const monthInputWrapStyle = {
  position: "relative",
  width: "100%",
};

const monthInputStyle = {
  ...inputStyle,
  paddingRight: "34px",
  WebkitAppearance: "none",
  appearance: "none",
};

const monthChevronStyle = {
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  color: colors.textMuted,
  pointerEvents: "none",
};

const warningStyle = {
  margin: 0,
  padding: "8px 10px",
  borderRadius: radius.md,
  background: "rgba(245, 158, 11, 0.12)",
  border: `1px solid rgba(245, 158, 11, 0.35)`,
  color: colors.amber,
  fontSize: "12px",
};

const validationBoxStyle = {
  marginTop: "12px",
  padding: "10px 12px",
  borderRadius: radius.md,
  background: "rgba(239, 68, 68, 0.12)",
  border: `1px solid rgba(239, 68, 68, 0.35)`,
  color: colors.red,
  fontSize: "13px",
  fontWeight: 600,
};

const lastSavedStyle = {
  margin: "10px 0 0 0",
  color: colors.textMuted,
  fontSize: "10px",
  textAlign: "center",
};

export default AppSettingsPanel;