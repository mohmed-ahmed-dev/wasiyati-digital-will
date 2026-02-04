import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { WasiyyaData } from "@/types/wasiyya";
import { FiPlus, FiFileText, FiDownload, FiPrinter, FiTrash2, FiCalendar } from "react-icons/fi";
import { toast } from "sonner";

const Dashboard = () => {
  const [wasiyyas, setWasiyyas] = useState<WasiyyaData[]>([]);

  useEffect(() => {
    const savedWasiyyas = JSON.parse(localStorage.getItem("wasiyyas") || "[]");
    setWasiyyas(savedWasiyyas);
  }, []);

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleDelete = (index: number) => {
    const updatedWasiyyas = wasiyyas.filter((_, i) => i !== index);
    setWasiyyas(updatedWasiyyas);
    localStorage.setItem("wasiyyas", JSON.stringify(updatedWasiyyas));
    toast.success("تم حذف الوصية");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* رأس الصفحة */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-foreground">لوحة التحكم</h1>
              <p className="text-muted-foreground mt-1">إدارة وصاياك الرقمية</p>
            </div>
            <Link to="/wizard">
              <Button className="btn-primary">
                <FiPlus className="ml-2" />
                إنشاء وصية جديدة
              </Button>
            </Link>
          </motion.div>

          {/* قائمة الوصايا */}
          {wasiyyas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wasiyyas.map((wasiyya, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card-elevated p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <FiFileText className="text-primary" size={24} />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(index)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <FiTrash2 size={18} />
                    </Button>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {wasiyya.userInfo.fullName}
                  </h3>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                    <FiCalendar size={14} />
                    <span>{formatDate(wasiyya.createdAt)}</span>
                  </div>

                  <div className="text-sm text-muted-foreground space-y-1 mb-4">
                    <p>الورثة: {wasiyya.heirs.length}</p>
                    <p>الديون/الأمانات: {wasiyya.debts.length}</p>
                    <p>الصدقات: {wasiyya.charities.length}</p>
                    <p>الرسائل: {wasiyya.messages.length}</p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrint}
                      className="flex-1"
                    >
                      <FiPrinter className="ml-1" size={14} />
                      طباعة
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toast.info("سيتم تفعيل التحميل قريباً")}
                      className="flex-1"
                    >
                      <FiDownload className="ml-1" size={14} />
                      تحميل
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FiFileText className="text-muted-foreground" size={48} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">لا توجد وصايا بعد</h2>
              <p className="text-muted-foreground mb-6">
                ابدأ بإنشاء وصيتك الرقمية الأولى
              </p>
              <Link to="/wizard">
                <Button className="btn-primary">
                  <FiPlus className="ml-2" />
                  إنشاء وصية جديدة
                </Button>
              </Link>
            </motion.div>
          )}

          {/* قسم التواصل */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 p-6 bg-card rounded-2xl border border-border text-center"
          >
            <h3 className="text-xl font-bold text-foreground mb-2">تواصل معنا</h3>
            <p className="text-muted-foreground mb-4">
              للاستفسار أو الدعم، تواصل معنا عبر منصات التواصل الاجتماعي
            </p>
            <div className="flex justify-center">
              <SocialLinks size="lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
