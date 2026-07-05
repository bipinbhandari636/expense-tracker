export const currencySymbols = {
  USD: '$',
  NPR: 'रू',
  INR: '₹',
  EUR: '€'
};

export function formatCurrency(value, currency = 'USD') {
  return `${currencySymbols[currency] || ''}${Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function todayLabel() {
  return new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

export function isFutureDate(date) {
  return new Date(date) > new Date();
}
