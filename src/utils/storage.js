import {
  defaultBudget,
  defaultExpenses,
  defaultIncome,
  defaultNotifications,
  defaultProfile,
  defaultSettings,
  expenseCategories
} from '../data/sampleData.js';

const PREFIX = 'petbms_';

const defaults = {
  expenses: defaultExpenses,
  income: defaultIncome,
  budget: defaultBudget,
  categories: expenseCategories,
  profile: defaultProfile,
  settings: defaultSettings,
  notifications: defaultNotifications,
  user: null
};

export function storageKey(key) {
  return `${PREFIX}${key}`;
}

export function readStorage(key) {
  const raw = localStorage.getItem(storageKey(key));
  if (!raw) {
    return structuredClone(defaults[key]);
  }
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(defaults[key]);
  }
}

export function writeStorage(key, value) {
  localStorage.setItem(storageKey(key), JSON.stringify(value));
  return value;
}

export function seedStorage() {
  Object.entries(defaults).forEach(([key, value]) => {
    if (localStorage.getItem(storageKey(key)) === null) {
      writeStorage(key, value);
    }
  });
}

export function clearSession() {
  writeStorage('user', null);
}
