import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './context/AppProviders.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import LoadingScreen from './components/common/LoadingScreen.jsx';

const Login = lazy(() => import('./pages/Login.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Expenses = lazy(() => import('./pages/Expenses.jsx'));
const Income = lazy(() => import('./pages/Income.jsx'));
const Categories = lazy(() => import('./pages/Categories.jsx'));
const Budget = lazy(() => import('./pages/Budget.jsx'));
const Reports = lazy(() => import('./pages/Reports.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const Help = lazy(() => import('./pages/Help.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/" replace /> : children;
}

function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <Suspense fallback={<LoadingScreen />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<PublicRoute><Page><Login /></Page></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Page><Register /></Page></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><Page><ForgotPassword /></Page></PublicRoute>} />
          <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route index element={<Page><Dashboard /></Page>} />
            <Route path="expenses" element={<Page><Expenses /></Page>} />
            <Route path="income" element={<Page><Income /></Page>} />
            <Route path="categories" element={<Page><Categories /></Page>} />
            <Route path="budget" element={<Page><Budget /></Page>} />
            <Route path="reports" element={<Page><Reports /></Page>} />
            <Route path="profile" element={<Page><Profile /></Page>} />
            <Route path="settings" element={<Page><Settings /></Page>} />
            <Route path="help" element={<Page><Help /></Page>} />
          </Route>
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
