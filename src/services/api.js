import axios from 'axios';
import { readStorage, writeStorage } from '../utils/storage.js';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

const delay = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 80));
const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

function collectionApi(key, prefix) {
  return {
    async getAll() {
      return delay(readStorage(key));
    },
    async create(payload) {
      const item = { ...payload, id: uid(prefix), amount: Number(payload.amount), createdAt: new Date().toISOString() };
      const next = [item, ...readStorage(key)];
      writeStorage(key, next);
      return delay(item);
    },
    async update(id, payload) {
      const next = readStorage(key).map((item) => (item.id === id ? { ...item, ...payload, amount: Number(payload.amount) } : item));
      writeStorage(key, next);
      return delay(next.find((item) => item.id === id));
    },
    async remove(id) {
      writeStorage(key, readStorage(key).filter((item) => item.id !== id));
      return delay({ ok: true });
    }
  };
}

export const expenseApi = collectionApi('expenses', 'exp');
export const incomeApi = collectionApi('income', 'inc');

export const budgetApi = {
  get: () => delay(readStorage('budget')),
  save: (budget) => delay(writeStorage('budget', { ...budget, amount: Number(budget.amount) })),
  remove: () => delay(writeStorage('budget', null))
};

export const categoryApi = {
  getAll: () => delay(readStorage('categories')),
  create: (name) => {
    const next = [...new Set([...readStorage('categories'), name.trim()])];
    return delay(writeStorage('categories', next));
  },
  rename: (oldName, newName) => {
    const next = readStorage('categories').map((category) => (category === oldName ? newName.trim() : category));
    writeStorage('expenses', readStorage('expenses').map((item) => (item.category === oldName ? { ...item, category: newName.trim() } : item)));
    return delay(writeStorage('categories', next));
  },
  remove: (name) => delay(writeStorage('categories', readStorage('categories').filter((category) => category !== name)))
};

export const profileApi = {
  get: () => delay(readStorage('profile')),
  update: (profile) => delay(writeStorage('profile', profile))
};

export const settingsApi = {
  get: () => delay(readStorage('settings')),
  update: (settings) => delay(writeStorage('settings', settings))
};

export const notificationApi = {
  getAll: () => delay(readStorage('notifications')),
  push: (message, type = 'info') => {
    const item = { id: uid('note'), message, type, read: false, createdAt: new Date().toISOString() };
    return delay(writeStorage('notifications', [item, ...readStorage('notifications')]));
  },
  dismiss: (id) => delay(writeStorage('notifications', readStorage('notifications').filter((item) => item.id !== id))),
  markAllRead: () => delay(writeStorage('notifications', readStorage('notifications').map((item) => ({ ...item, read: true }))))
};
