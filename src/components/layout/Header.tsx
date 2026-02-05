import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiUser, FiLogOut, FiFileText, FiBookOpen } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import myWillImg from '../../assets/my-will2.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const navLinks = [
    { href: "/", label: "الرئيسية", icon: null },
    { href: "/guidance", label: "إرشادات ونصائح", icon: FiBookOpen },
    { href: "/about", label: "عن التطبيق", icon: null },
    { href: "/faq", label: "الأسئلة الشائعة", icon: null },
    { href: "/support", label: "الدعم والتواصل", icon: null },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    toast.success("تم تسجيل الخروج بنجاح");
    navigate("/");
    setIsUserMenuOpen(false);
    setIsMenuOpen(false);
  };

  const handleStartWill = () => {
    if (!isAuthenticated) {
      localStorage.setItem("redirect_after_login", "/wizard");
      navigate("/auth");
    } else {
      navigate("/wizard");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* الشعار المحسّن */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
             <img 
                src={myWillImg} 
                alt="وصيتي الرقمية" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                وصيتي الرقمية
              </h1>
              <p className="text-xs text-muted-foreground">المنصة الرقمية للأثر الباقي</p>
            </div>
          </Link>

          {/* القائمة للشاشات الكبيرة */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.icon && <link.icon size={16} />}
                {link.label}
              </Link>
            ))}
          </nav>

          {/* أزرار الإجراءات */}
          <div className="flex items-center gap-3">
            {/* إذا كان المستخدم مسجل دخول */}
            {isAuthenticated ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border hover:bg-muted transition-colors"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <FiUser className="text-primary" size={16} />
                  </div>
                  <span className="text-sm font-medium hidden lg:block">
                    {user?.email.split('@')[0]}
                  </span>
                </button>

                {/* قائمة المستخدم المنسدلة */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-lg overflow-hidden"
                    >
                      <div className="p-3 border-b border-border bg-muted/50">
                        <p className="text-xs text-muted-foreground">مسجل الدخول</p>
                        <p className="text-sm font-medium text-foreground truncate">
                          {user?.email}
                        </p>
                      </div>
                      <div className="py-2">
                        <Link
                          to="/dashboard"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors"
                        >
                          <FiFileText className="text-primary" size={18} />
                          <span className="text-sm">لوحة التحكم</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors w-full text-right text-red-500"
                        >
                          <FiLogOut size={18} />
                          <span className="text-sm">تسجيل الخروج</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/auth" className="hidden md:block">
                <Button variant="outline" size="sm" className="rounded-xl border-primary/20 hover:bg-primary/5">
                  تسجيل الدخول
                </Button>
              </Link>
            )}

            {/* زر ابدأ وصيتك */}
            <Button 
              onClick={handleStartWill}
              size="sm" 
              className="rounded-xl bg-gradient-to-r from-primary to-primary/90 hover:shadow-lg transition-all"
            >
              <span className="hidden sm:inline">ابدأ وصيتك الآن</span>
              <span className="sm:hidden">ابدأ الآن</span>
            </Button>

            {/* زر القائمة للموبايل */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
              aria-label="القائمة"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* القائمة المنسدلة للموبايل */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {/* معلومات المستخدم في الموبايل */}
              {isAuthenticated && (
                <div className="mb-3 p-3 bg-muted/50 rounded-xl border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <FiUser className="text-primary" size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground">مسجل الدخول</p>
                      <p className="text-sm font-medium text-foreground truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to="/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-card rounded-lg text-sm hover:bg-muted transition-colors"
                    >
                      <FiFileText size={16} />
                      لوحة التحكم
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-card rounded-lg text-sm hover:bg-red-50 text-red-500 transition-colors"
                    >
                      <FiLogOut size={16} />
                      تسجيل الخروج
                    </button>
                  </div>
                </div>
              )}

              {/* روابط القائمة */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive(link.href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {link.icon && <link.icon size={18} />}
                  {link.label}
                </Link>
              ))}

              {/* تسجيل الدخول للموبايل (فقط إذا لم يكن مسجل) */}
              {!isAuthenticated && (
                <Link
                  to="/auth"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-primary bg-primary/5 hover:bg-primary/10 transition-colors text-center border border-primary/20"
                >
                  تسجيل الدخول
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;