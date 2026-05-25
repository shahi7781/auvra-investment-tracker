export function createBackupData({
  monthlyEntries,
  currentPrices,
  appSettings,
}) {
  return {
    appName: "Investment Plan Engine",
    backupVersion: "1.0",
    exportedAt: new Date().toISOString(),
    data: {
      monthlyEntries,
      currentPrices,
      appSettings,
    },
  };
}

export function downloadJsonBackup(backupData) {
  const jsonString = JSON.stringify(backupData, null, 2);

  const blob = new Blob([jsonString], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `investment-tracker-backup-${new Date()
    .toISOString()
    .slice(0, 10)}.json`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

export function validateBackupData(backupData) {
  if (!backupData || typeof backupData !== "object") {
    return false;
  }

  if (!backupData.data) {
    return false;
  }

  if (!backupData.data.monthlyEntries) {
    return false;
  }

  if (!backupData.data.currentPrices) {
    return false;
  }

  return true;
}