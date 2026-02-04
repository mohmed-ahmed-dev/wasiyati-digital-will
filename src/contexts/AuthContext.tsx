import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string } | null;
  login: (email: string) => void;
  logout: () => void;
  checkAuth: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<{ email: string } | null>(null);

  // Check authentication status on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem("auth_token");
    const storedUser = localStorage.getItem("user_data");
    
    if (storedAuth && storedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // Generate a simple token (in production, this would come from backend)
    const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const userData = { email };
    
    // Store in localStorage
    localStorage.setItem("auth_token", token);
    localStorage.setItem("user_data", JSON.stringify(userData));
    
    // Update state
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    // Clear localStorage
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_data");
    
    // Clear state
    setIsAuthenticated(false);
    setUser(null);
  };

  const checkAuth = (): boolean => {
    const token = localStorage.getItem("auth_token");
    return !!token;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};