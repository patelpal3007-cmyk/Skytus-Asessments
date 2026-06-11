import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  // 1. Get the auth state from our Context
  const { isAuthenticated } = useAuth();

  // 2. If not authenticated, redirect to the login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 3. If authenticated, render the child route components (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;