import { lazy, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import { useAuthStore } from './hooks/useAuth';

const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const RoleSelection = lazy(() => import('./pages/RoleSelection'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const EmployeeDashboard = lazy(() => import('./pages/EmployeeDashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));
const AddExpense = lazy(() => import('./pages/AddExpense'));
const AIAdvisor = lazy(() => import('./pages/AIAdvisor'));
const Investments = lazy(() => import('./pages/Investments'));
const Savings = lazy(() => import('./pages/Savings'));
const SocialSplit = lazy(() => import('./pages/SocialSplit'));

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center text-slate-100">Loading...</div>
);

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/role" element={<RoleSelection />} />
        </Route>

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/ai-advisor" element={<AIAdvisor />} />
          <Route path="/investments" element={<Investments />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/social-splits" element={<SocialSplit />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
