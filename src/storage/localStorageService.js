const STORAGE_KEY = "investmentMonthlyEntries";

export function loadMonthlyEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return {};

  try {
    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return parsed;
  } catch {
    return {};
  }
}

export function saveMonthlyEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getEntryForMonth(entries, month) {
  return entries[month] || null;
}

export function saveEntryForMonth(entries, month, entry) {
  return {
    ...entries,
    [month]: entry,
  };
}

export function deleteEntryForMonth(entries, month) {
  const updatedEntries = { ...entries };
  delete updatedEntries[month];
  return updatedEntries;
}

const CURRENT_PRICES_KEY = "investmentCurrentPrices";

export function loadCurrentPrices() {
  const fallbackPrices = {
    nifty: "",
    gold: "",
    midcap: "",
    updatedAt: "",
  };

  const saved = localStorage.getItem(CURRENT_PRICES_KEY);

  if (!saved) return fallbackPrices;

  try {
    const parsed = JSON.parse(saved);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return fallbackPrices;
    }

    return {
      ...fallbackPrices,
      ...parsed,
    };
  } catch {
    return fallbackPrices;
  }
}

export function saveCurrentPrices(prices) {
  localStorage.setItem(CURRENT_PRICES_KEY, JSON.stringify(prices));
}

const APP_SETTINGS_KEY = "investmentAppSettings";

export function loadAppSettings(defaultSettings) {
  const saved = localStorage.getItem(APP_SETTINGS_KEY);

  if (!saved) return defaultSettings;

  try {
    return {
      ...defaultSettings,
      ...JSON.parse(saved),
    };
  } catch {
    return defaultSettings;
  }
}

export function saveAppSettings(settings) {
  localStorage.setItem(
    APP_SETTINGS_KEY,
    JSON.stringify(settings)
  );
}