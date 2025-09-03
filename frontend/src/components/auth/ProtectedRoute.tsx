// src/components/auth/ProtectedRoute.tsx

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = () => {
  const { user } = useAuth();

  // If a user is logged in, show the page they requested (Outlet).
  // Otherwise, redirect them to the /signup page.
  return user ? <Outlet /> : <Navigate to="/signup" replace />;
};

export default ProtectedRoute;