import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

/**
 * Custom hook to enforce authentication in components
 * This is an additional safety layer on top of ProtectedRoute
 * 
 * Usage:
 * const WizardPage = () => {
 *   useRequireAuth();
 *   // rest of component...
 * }
 */
export const useRequireAuth = (redirectPath: string = "/wizard") => {
  const { isAuthenticated, checkAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const verifyAuth = () => {
      const isAuth = checkAuth();
      
      if (!isAuth || !isAuthenticated) {
        toast.error("يجب عليك تسجيل الدخول للوصول إلى هذه الصفحة");
        localStorage.setItem("redirect_after_login", redirectPath);
        navigate("/auth", { replace: true });
      }
    };

    verifyAuth();
  }, [isAuthenticated, checkAuth, navigate, redirectPath]);

  return isAuthenticated;
};

export default useRequireAuth;