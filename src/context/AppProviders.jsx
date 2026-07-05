import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { toast } from 'react-toastify';
import {
  budgetApi,
  categoryApi,
  expenseApi,
  incomeApi,
  notificationApi,
  profileApi,
  settingsApi
} from '../services/api.js';
import { clearSession, readStorage, seedStorage, writeStorage } from '../utils/storage.js';

const AuthContext = createContext(null);
const FinanceContext = createContext(null);
const ThemeContext = createContext(null);
const NotificationContext = createContext(null);
const ProfileContext = createContext(null);

export const useAuth = () => useContext(AuthContext);
export const useFinance = () => useContext(FinanceContext);
export const useTheme = () => useContext(ThemeContext);
export const useNotifications = () => useContext(NotificationContext);
export const useProfile = () => useContext(ProfileContext);

export function AppProviders({ children }) {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [budget, setBudget] = useState(null);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState(readStorage('settings'));
  const [notifications, setNotifications] = useState([]);
  const [profile, setProfile] = useState(readStorage('profile'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedStorage();
    Promise.all([
      expenseApi.getAll(),
      incomeApi.getAll(),
      budgetApi.get(),
      categoryApi.getAll(),
      notificationApi.getAll(),
      profileApi.get(),
      settingsApi.get()
    ]).then(([expenseRows, incomeRows, savedBudget, savedCategories, savedNotifications, savedProfile, savedSettings]) => {
      setUser(readStorage('user'));
      setExpenses(expenseRows);
      setIncome(incomeRows);
      setBudget(savedBudget);
      setCategories(savedCategories);
      setNotifications(savedNotifications);
      setProfile(savedProfile);
      setSettings(savedSettings);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = settings.theme === 'system' ? (systemDark ? 'dark' : 'light') : settings.theme;
  }, [settings.theme]);

  const notify = async (message, type = 'info') => {
    if (settings.notificationsEnabled) toast[type]?.(message) || toast(message);
    const next = await notificationApi.push(message, type);
    setNotifications(next);
  };

  const authValue = useMemo(() => ({
    user,
    login: (email, password) => {
      if (!email || !password) {
        toast.error('Email and password are required.');
        return false;
      }
      const session = { email, name: profile.username || email.split('@')[0] };
      writeStorage('user', session);
      setUser(session);
      toast.success('Logged in successfully.');
      return true;
    },
    register: (payload) => {
      if (!payload.name || !payload.email || !payload.password) {
        toast.error('All fields are required.');
        return false;
      }
      const session = { email: payload.email, name: payload.name };
      writeStorage('user', session);
      setProfile((current) => ({ ...current, username: payload.name, email: payload.email }));
      writeStorage('profile', { ...profile, username: payload.name, email: payload.email });
      writeStorage('user', session);
      setUser(session);
      toast.success('Account created.');
      return true;
    },
    logout: () => {
      clearSession();
      setUser(null);
      toast.info('Logged out.');
    }
  }), [profile, user]);

  const financeValue = useMemo(() => ({
    expenses,
    income,
    budget,
    categories,
    loading,
    addExpense: async (payload) => {
      const item = await expenseApi.create(payload);
      setExpenses((current) => [item, ...current]);
      notify('Expense added.', 'success');
    },
    updateExpense: async (id, payload) => {
      const item = await expenseApi.update(id, payload);
      setExpenses((current) => current.map((row) => (row.id === id ? item : row)));
      notify('Expense updated.', 'success');
    },
    deleteExpense: async (id) => {
      await expenseApi.remove(id);
      setExpenses((current) => current.filter((row) => row.id !== id));
      notify('Expense deleted.', 'info');
    },
    addIncome: async (payload) => {
      const item = await incomeApi.create(payload);
      setIncome((current) => [item, ...current]);
      notify('Income added.', 'success');
    },
    updateIncome: async (id, payload) => {
      const item = await incomeApi.update(id, payload);
      setIncome((current) => current.map((row) => (row.id === id ? item : row)));
      notify('Income updated.', 'success');
    },
    deleteIncome: async (id) => {
      await incomeApi.remove(id);
      setIncome((current) => current.filter((row) => row.id !== id));
      notify('Income deleted.', 'info');
    },
    saveBudget: async (payload) => {
      const saved = await budgetApi.save(payload);
      setBudget(saved);
      notify('Budget saved.', 'success');
    },
    deleteBudget: async () => {
      await budgetApi.remove();
      setBudget(null);
      notify('Budget deleted.', 'info');
    },
    createCategory: async (name) => {
      const next = await categoryApi.create(name);
      setCategories(next);
      notify('Category created.', 'success');
    },
    renameCategory: async (oldName, newName) => {
      const next = await categoryApi.rename(oldName, newName);
      setCategories(next);
      setExpenses(readStorage('expenses'));
      notify('Category renamed.', 'success');
    },
    deleteCategory: async (name) => {
      const next = await categoryApi.remove(name);
      setCategories(next);
      notify('Category deleted.', 'info');
    }
  }), [budget, categories, expenses, income, loading, settings.notificationsEnabled]);

  const themeValue = useMemo(() => ({
    settings,
    updateSettings: async (payload) => {
      const saved = await settingsApi.update({ ...settings, ...payload });
      setSettings(saved);
      toast.success('Settings saved.');
    },
    toggleTheme: async () => {
      const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
      const saved = await settingsApi.update({ ...settings, theme: nextTheme });
      setSettings(saved);
    }
  }), [settings]);

  const notificationValue = useMemo(() => ({
    notifications,
    dismiss: async (id) => setNotifications(await notificationApi.dismiss(id)),
    markAllRead: async () => setNotifications(await notificationApi.markAllRead()),
    notify
  }), [notifications, settings.notificationsEnabled]);

  const profileValue = useMemo(() => ({
    profile,
    updateProfile: async (payload) => {
      const saved = await profileApi.update(payload);
      setProfile(saved);
      toast.success('Profile updated.');
    }
  }), [profile]);

  return (
    <AuthContext.Provider value={authValue}>
      <ThemeContext.Provider value={themeValue}>
        <NotificationContext.Provider value={notificationValue}>
          <ProfileContext.Provider value={profileValue}>
            <FinanceContext.Provider value={financeValue}>{children}</FinanceContext.Provider>
          </ProfileContext.Provider>
        </NotificationContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}
