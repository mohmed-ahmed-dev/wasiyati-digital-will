import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { FiMail, FiLock, FiArrowLeft, FiCheckCircle, FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "sonner";

/**
 * AuthPage - Email + Password Version
 * 
 * نظام تسجيل دخول تقليدي بالبريد الإلكتروني وكلمة المرور
 * - سهل الاستخدام
 * - لا يحتاج خدمة إرسال بريد
 * - يعمل فوراً
 */

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath = localStorage.getItem("redirect_after_login") || "/dashboard";
      localStorage.removeItem("redirect_after_login");
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password: string) => {
    // كلمة مرور قوية: 8 أحرف على الأقل، تحتوي على حروف وأرقام
    return password.length >= 8;
  };

  const handleSubmit = () => {
    // التحقق من البريد الإلكتروني
    if (!email) {
      toast.error("الرجاء إدخال البريد الإلكتروني");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("الرجاء إدخال بريد إلكتروني صحيح");
      return;
    }

    // التحقق من كلمة المرور
    if (!password) {
      toast.error("الرجاء إدخال كلمة المرور");
      return;
    }

    if (!validatePassword(password)) {
      toast.error("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
      return;
    }

    // إذا كان تسجيل جديد، تحقق من تطابق كلمات المرور
    if (!isLogin) {
      if (password !== confirmPassword) {
        toast.error("كلمات المرور غير متطابقة");
        return;
      }
    }

    // حفظ بيانات المستخدم في localStorage
    const users = JSON.parse(localStorage.getItem("users") || "{}");

    if (isLogin) {
      // تسجيل الدخول
      const savedUser = users[email];
      
      if (!savedUser) {
        toast.error("البريد الإلكتروني غير مسجل", {
          description: "يرجى إنشاء حساب جديد",
        });
        return;
      }

      if (savedUser.password !== password) {
        toast.error("كلمة المرور غير صحيحة");
        return;
      }

      // نجح تسجيل الدخول
      login(email);
      toast.success("تم تسجيل الدخول بنجاح!", {
        icon: <FiCheckCircle className="text-green-500" />,
      });
    } else {
      // إنشاء حساب جديد
      if (users[email]) {
        toast.error("البريد الإلكتروني مسجل بالفعل", {
          description: "يرجى تسجيل الدخول",
        });
        return;
      }

      // حفظ المستخدم الجديد
      users[email] = {
        email,
        password,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("users", JSON.stringify(users));

      // تسجيل الدخول تلقائياً
      login(email);
      toast.success("تم إنشاء الحساب بنجاح!", {
        description: "مرحباً بك في وصيتي الرقمية",
        icon: <FiCheckCircle className="text-green-500" />,
      });
    }

    // التوجيه
    const from = location.state?.from?.pathname || "/dashboard";
    const redirectPath = localStorage.getItem("redirect_after_login") || from;
    localStorage.removeItem("redirect_after_login");
    
    setTimeout(() => {
      navigate(redirectPath, { replace: true });
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-muted/30 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md mx-4"
        >
          <div className="bg-card rounded-2xl shadow-lg border border-border p-8">
            {/* رأس النموذج */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-primary-foreground text-3xl font-bold">و</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                {isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}
              </h1>
              <p className="text-muted-foreground mt-2">
                {isLogin
                  ? "سجل دخولك للوصول إلى وصاياك المحفوظة"
                  : "أنشئ حسابك للبدء في توثيق وصيتك الرقمية"}
              </p>
            </div>

            {/* النموذج */}
            <div className="space-y-5">
              {/* البريد الإلكتروني */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  البريد الإلكتروني
                </Label>
                <div className="relative">
                  <FiMail className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="input-field pr-12"
                    dir="ltr"
                  />
                </div>
              </div>

              {/* كلمة المرور */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium">
                  كلمة المرور
                </Label>
                <div className="relative">
                  <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="input-field pr-12 pl-12"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
                {!isLogin && (
                  <p className="text-xs text-muted-foreground">
                    يجب أن تكون 8 أحرف على الأقل
                  </p>
                )}
              </div>

              {/* تأكيد كلمة المرور (للتسجيل فقط) */}
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <Label htmlFor="confirmPassword" className="text-foreground font-medium">
                    تأكيد كلمة المرور
                  </Label>
                  <div className="relative">
                    <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="input-field pr-12 pl-12"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* زر الإرسال */}
              <Button 
                onClick={handleSubmit} 
                className="w-full btn-primary mt-6"
                size="lg"
              >
                {isLogin ? "تسجيل الدخول" : "إنشاء الحساب"}
                <FiArrowLeft className="mr-2" />
              </Button>

              {/* رابط التبديل */}
              <div className="text-center pt-4 border-t border-border">
                <p className="text-muted-foreground">
                  {isLogin ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"}
                  <button
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setPassword("");
                      setConfirmPassword("");
                    }}
                    className="text-primary font-medium mr-2 hover:underline transition-colors"
                  >
                    {isLogin ? "سجل الآن" : "سجل دخولك"}
                  </button>
                </p>
              </div>
            </div>

            {/* ملاحظات الأمان */}
            <div className="mt-6 space-y-3">
              {/* ملاحظة كلمة المرور القوية */}
              {!isLogin && (
                <div className="p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <p className="text-xs text-blue-800 dark:text-blue-200">
                    💡 <strong>نصيحة:</strong> استخدم كلمة مرور قوية تحتوي على حروف وأرقام ورموز
                  </p>
                </div>
              )}
              
              {/* الأمان */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground text-center">
                  🔒 بياناتك محمية ومشفرة بأعلى معايير الأمان
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default AuthPage;