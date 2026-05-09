import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Analyzer from './pages/Analyzer';
import Navbar from './components/Navbar';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--text-2)' }}>Loading…</div>;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/" replace /> : children;
};

const Layout = ({ children }) => (
  <>
    <Navbar />
    <main style={{ paddingTop: '72px', minHeight: '100vh', position: 'relative', zIndex: 2 }}>
      {children}
    </main>
  </>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login"   element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup"  element={<PublicRoute><Signup /></PublicRoute>} />
      <Route path="/"        element={<PrivateRoute><Layout><Dashboard /></Layout></PrivateRoute>} />
      <Route path="/analyze" element={<PrivateRoute><Layout><Analyzer /></Layout></PrivateRoute>} />
      <Route path="*"        element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
