import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/layout/Layout";
import { FiMail, FiLock, FiArrowLeft } from "react-icons/fi";
import { toast } from "sonner";

const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handleSendOtp = () => {
    if (!email) {
      toast.error("الرجاء إدخال البريد الإلكتروني");
      return;
    }
    
    // محاكاة إرسال OTP
    toast.success("تم إرسال رمز التحقق إلى بريدك الإلكتروني");
    setShowOtp(true);
  };

  const handleVerifyOtp = () => {
    if (!otp || otp.length < 4) {
      toast.error("الرجاء إدخال رمز التحقق");
      return;
    }
    
    // محاكاة التحقق
    toast.success(isLogin ? "تم تسجيل الدخول بنجاح" : "تم إنشاء الحساب بنجاح");
    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center bg-muted/30 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md mx-4"
        >
          <div className="bg-card rounded-2xl shadow-md border border-border p-8">
            {/* رأس النموذج */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-foreground text-3xl font-bold">و</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground">
                {isLogin ? "تسجيل الدخول" : "إنشاء حساب جديد"}
              </h1>
              <p className="text-muted-foreground mt-2">
                {isLogin
                  ? "سجل دخولك للوصول إلى وصاياك"
                  : "أنشئ حسابك للبدء في توثيق وصيتك"}
              </p>
            </div>

            {/* النموذج */}
            <div className="space-y-5">
              {/* البريد الإلكتروني */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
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
                    className="input-field pr-12"
                    dir="ltr"
                    disabled={showOtp}
                  />
                </div>
              </div>

              {/* رمز التحقق OTP */}
              {showOtp && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-2"
                >
                  <Label htmlFor="otp" className="text-foreground">
                    رمز التحقق
                  </Label>
                  <div className="relative">
                    <FiLock className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="otp"
                      type="text"
                      placeholder="أدخل الرمز المرسل"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="input-field pr-12"
                      maxLength={6}
                      dir="ltr"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    تم إرسال رمز التحقق إلى {email}
                  </p>
                </motion.div>
              )}

              {/* زر الإجراء */}
              {!showOtp ? (
                <Button onClick={handleSendOtp} className="w-full btn-primary">
                  إرسال رمز التحقق
                  <FiArrowLeft className="mr-2" />
                </Button>
              ) : (
                <Button onClick={handleVerifyOtp} className="w-full btn-primary">
                  {isLogin ? "تسجيل الدخول" : "إنشاء الحساب"}
                  <FiArrowLeft className="mr-2" />
                </Button>
              )}

              {/* رابط التبديل */}
              <div className="text-center pt-4 border-t border-border">
                <p className="text-muted-foreground">
                  {isLogin ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"}
                  <button
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setShowOtp(false);
                      setOtp("");
                    }}
                    className="text-primary font-medium mr-2 hover:underline"
                  >
                    {isLogin ? "سجل الآن" : "سجل دخولك"}
                  </button>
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
