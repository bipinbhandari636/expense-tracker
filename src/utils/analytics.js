export const sumAmount = (items) => items.reduce((total, item) => total + Number(item.amount || 0), 0);

export function currentMonthItems(items) {
  const month = new Date().toISOString().slice(0, 7);
  return items.filter((item) => item.date?.startsWith(month));
}

export function groupByCategory(items) {
  return items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + Number(item.amount || 0);
    return acc;
  }, {});
}

export function monthlyTotals(items) {
  const totals = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));
    return { label: date.toLocaleString(undefined, { month: 'short' }), month: date.toISOString().slice(0, 7), total: 0 };
  });
  items.forEach((item) => {
    const bucket = totals.find((entry) => entry.month === item.date?.slice(0, 7));
    if (bucket) bucket.total += Number(item.amount || 0);
  });
  return totals;
}

export function weeklyTotals(items) {
  const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const totals = labels.map((label) => ({ label, total: 0 }));
  items.forEach((item) => {
    totals[new Date(item.date).getDay()].total += Number(item.amount || 0);
  });
  return totals;
}

export function filterByRange(items, range, custom = {}) {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);

  if (range === 'today') start.setHours(0, 0, 0, 0);
  if (range === 'week') start.setDate(now.getDate() - 7);
  if (range === 'month') start.setMonth(now.getMonth(), 1);
  if (range === 'year') start.setMonth(0, 1);
  if (range === 'custom') {
    return items.filter((item) => (!custom.from || item.date >= custom.from) && (!custom.to || item.date <= custom.to));
  }
  return items.filter((item) => {
    const date = new Date(item.date);
    return date >= start && date <= end;
  });
}
