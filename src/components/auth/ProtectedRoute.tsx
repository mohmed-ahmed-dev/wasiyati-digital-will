import { ReactNode, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { FiLock } from "react-icons/fi";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, checkAuth } = useAuth();
  const location = useLocation();

  // Double-check authentication on mount and route change
  useEffect(() => {
    checkAuth();
  }, [location.pathname, checkAuth]);

  // If not authenticated, redirect to login page
  if (!isAuthenticated) {
    // Save the attempted URL to redirect back after login
    localStorage.setItem("redirect_after_login", location.pathname);
    
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If authenticated, render the protected content
  return <>{children}</>;
};

// Optional: Loading component while checking auth
export const AuthCheckLoader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiLock className="text-primary text-2xl animate-pulse" />
        </div>
        <p className="text-muted-foreground">جاري التحقق من صلاحية الدخول...</p>
      </motion.div>
    </div>
  );
};

export default ProtectedRoute;