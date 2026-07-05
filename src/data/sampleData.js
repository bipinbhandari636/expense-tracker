export const expenseCategories = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Medical',
  'Education',
  'Entertainment',
  'Travel',
  'Others'
];

export const incomeCategories = ['Salary', 'Freelance', 'Bonus', 'Business', 'Investment', 'Others'];

export const paymentMethods = ['Cash', 'Card', 'UPI', 'Bank Transfer', 'Wallet'];

const today = new Date();
const isoDate = (daysAgo = 0) => {
  const date = new Date(today);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
};

export const defaultExpenses = [
  ['Groceries', 72, 'Food', 'Card', 1],
  ['Bus pass', 18, 'Transport', 'Cash', 2],
  ['Internet bill', 46, 'Bills', 'Bank Transfer', 3],
  ['Movie night', 24, 'Entertainment', 'Wallet', 4],
  ['Books', 38, 'Education', 'Card', 5],
  ['Pharmacy', 21, 'Medical', 'Cash', 6],
  ['Coffee meeting', 14, 'Food', 'UPI', 7],
  ['Ride share', 12, 'Transport', 'Wallet', 8],
  ['Shoes', 85, 'Shopping', 'Card', 9],
  ['Electricity', 64, 'Bills', 'Bank Transfer', 10],
  ['Lunch', 17, 'Food', 'Cash', 11],
  ['Stationery', 11, 'Education', 'UPI', 12],
  ['Weekend trip', 130, 'Travel', 'Card', 13],
  ['Doctor visit', 55, 'Medical', 'Cash', 14],
  ['Streaming plan', 13, 'Entertainment', 'Card', 15],
  ['Vegetables', 28, 'Food', 'Cash', 16],
  ['Phone recharge', 20, 'Bills', 'Wallet', 18],
  ['Gift', 42, 'Shopping', 'UPI', 21],
  ['Train ticket', 31, 'Travel', 'Bank Transfer', 24],
  ['Misc supplies', 19, 'Others', 'Cash', 27]
].map(([title, amount, category, paymentMethod, daysAgo], index) => ({
  id: `exp-${index + 1}`,
  title,
  amount,
  category,
  paymentMethod,
  date: isoDate(daysAgo),
  notes: `${title} payment recorded.`,
  createdAt: new Date(today.getTime() - daysAgo * 86400000).toISOString()
}));

export const defaultIncome = [
  ['Monthly salary', 1450, 'Salary', 'Bank Transfer', 1],
  ['Website project', 380, 'Freelance', 'Bank Transfer', 5],
  ['Performance bonus', 120, 'Bonus', 'Bank Transfer', 9],
  ['Family business help', 210, 'Business', 'Cash', 12],
  ['Dividend', 35, 'Investment', 'Bank Transfer', 16],
  ['Tutoring', 95, 'Freelance', 'UPI', 18],
  ['Allowance', 80, 'Others', 'Cash', 20],
  ['Design task', 160, 'Freelance', 'Wallet', 23],
  ['Investment return', 55, 'Investment', 'Bank Transfer', 25],
  ['Small sale', 45, 'Business', 'Cash', 28]
].map(([title, amount, category, paymentMethod, daysAgo], index) => ({
  id: `inc-${index + 1}`,
  title,
  amount,
  category,
  paymentMethod,
  date: isoDate(daysAgo),
  notes: `${title} received.`,
  createdAt: new Date(today.getTime() - daysAgo * 86400000).toISOString()
}));

export const defaultBudget = {
  id: 'budget-1',
  month: today.toISOString().slice(0, 7),
  amount: 1800,
  categoryLimits: {
    Food: 350,
    Transport: 150,
    Shopping: 250,
    Bills: 300,
    Medical: 160,
    Education: 180,
    Entertainment: 160,
    Travel: 220,
    Others: 120
  }
};

export const defaultProfile = {
  avatar: '',
  username: 'BCA Student',
  email: 'student@example.com',
  phone: '+977 9800000000',
  occupation: 'Student',
  monthlyIncomeGoal: 2200
};

export const defaultSettings = {
  theme: 'light',
  currency: 'USD',
  language: 'English',
  notificationsEnabled: true
};

export const defaultNotifications = [
  { id: 'n-1', type: 'success', message: 'Sample income added for this month.', read: false, createdAt: new Date().toISOString() },
  { id: 'n-2', type: 'warning', message: 'Food spending is approaching its category limit.', read: false, createdAt: new Date().toISOString() },
  { id: 'n-3', type: 'info', message: 'Reports are ready with the latest local data.', read: true, createdAt: new Date().toISOString() }
];
