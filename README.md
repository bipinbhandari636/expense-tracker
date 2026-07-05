# Personal Expense Tracker & Budget Management System

A complete React 18 frontend for a BCA final project. It uses local JSON-style data through Context API and LocalStorage today, while keeping all data access behind `src/services/api.js` so it can later be replaced by Flask REST API calls.

## Features

- Authentication UI with login, register, forgot password, protected routes, and LocalStorage session.
- Dashboard with summaries, quick actions, budget status, charts, recent transactions, and activity.
- Expense and income CRUD with search, filters, validation, live updates, and toast messages.
- Category management with create, rename, and delete.
- Budget management with monthly budget editor, progress, remaining amount, percentage, and alerts.
- Reports with Pie, Bar, Line charts, category distribution, income vs expense, recent 30 days, and date filters.
- CSV and PDF export from the browser.
- Profile, settings, notifications, help, loading, empty states, skeletons, and 404 page.
- Light, dark, and system themes with currency, language, and notification settings.
- Responsive sidebar, top navigation, accessible focus states, and modern CSS variable theming.

## Installation

```bash
npm install
npm run dev
```

Open the URL Vite prints in your terminal, usually `http://localhost:5173`.

## Folder Structure

```text
src/
  assets/
  components/
    common/
    layout/
  context/
  data/
  hooks/
  pages/
  services/
  styles/
  utils/
  App.jsx
  main.jsx
```

## Flask Integration Later

Replace the LocalStorage implementation inside `src/services/api.js` with Axios calls to your Flask endpoints. The pages and contexts already call service methods such as `expenseApi.getAll`, `expenseApi.create`, `incomeApi.update`, and `budgetApi.save`, so the UI does not need to be rewritten.
