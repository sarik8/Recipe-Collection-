import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

function ProtectedRoute() {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const hasToken = useAuthStore((state) => state.token !== null);
  const logout = useAuthStore((state) => state.logout);
  const location = useLocation();

  // An expired token is cleared out rather than left in storage
  useEffect(() => {
    if (!isAuthenticated && hasToken) {
      logout();
    }
  }, [isAuthenticated, hasToken, logout]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;