import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SocialLinks from "@/components/ui/SocialLinks";
import { WasiyyaData } from "@/types/wasiyya";
import { 
  FiPlus, 
  FiFileText, 
  FiDownload, 
  FiPrinter, 
  FiTrash2, 
  FiCalendar,
  FiEye,
  FiEdit2,
  FiUser,
  FiUsers,
  FiDollarSign,
  FiHeart,
  FiMessageSquare,
  FiAlertCircle
} from "react-icons/fi";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

const Dashboard = () => {
  const navigate = useNavigate();
  const [wasiyyas, setWasiyyas] = useState<WasiyyaData[]>([]);
  const [selectedWasiyya, setSelectedWasiyya] = useState<WasiyyaData | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  useEffect(() => {
    loadWasiyyas();
  }, []);

  const loadWasiyyas = () => {
    const savedWasiyyas = JSON.parse(localStorage.getItem("wasiyyas") || "[]");
    setWasiyyas(savedWasiyyas);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleTimeString("ar-SA", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleView = (wasiyya: WasiyyaData) => {
    setSelectedWasiyya(wasiyya);
    setViewDialogOpen(true);
  };

  const handleEdit = (index: number) => {
    const wasiyyaToEdit = wasiyyas[index];
    
    sessionStorage.setItem("editingWasiyya", JSON.stringify({
      data: wasiyyaToEdit,
      index: index
    }));
    
    toast.success("جاري تحميل الوصية للتعديل...", {
      description: "سيتم توجيهك إلى صفحة التعديل",
    });
    
    navigate("/wizard?edit=true");
  };

  const handleDeleteConfirm = (index: number) => {
    setDeleteIndex(index);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (deleteIndex !== null) {
      const updatedWasiyyas = wasiyyas.filter((_, i) => i !== deleteIndex);
      setWasiyyas(updatedWasiyyas);
      localStorage.setItem("wasiyyas", JSON.stringify(updatedWasiyyas));
      toast.success("تم حذف الوصية بنجاح");
      setDeleteDialogOpen(false);
      setDeleteIndex(null);
    }
  };

  const handlePrint = (wasiyya: WasiyyaData) => {
    toast.info("سيتم فتح نافذة الطباعة قريباً");
  };

  const handleDownload = (wasiyya: WasiyyaData) => {
    toast.info("سيتم تفعيل التحميل كـ PDF قريباً");
  };

  const stats = [
    {
      icon: FiFileText,
      label: "إجمالي الوصايا",
      value: wasiyyas.length,
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: FiUsers,
      label: "إجمالي الورثة",
      value: wasiyyas.reduce((sum, w) => sum + w.heirs.length, 0),
      color: "from-green-500 to-green-600"
    },
    {
      icon: FiHeart,
      label: "الصدقات الجارية",
      value: wasiyyas.reduce((sum, w) => sum + w.charities.length, 0),
      color: "from-rose-500 to-rose-600"
    },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* رأس الصفحة */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">لوحة التحكم</h1>
                <p className="text-muted-foreground mt-2">إدارة ومتابعة وصاياك الرقمية</p>
              </div>
              <Link to="/wizard">
                <Button className="btn-primary shadow-lg hover:shadow-xl transition-shadow" size="lg">
                  <FiPlus className="ml-2" />
                  إنشاء وصية جديدة
                </Button>
              </Link>
            </div>

            {/* إحصائيات سريعة */}
            {wasiyyas.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="card-elevated p-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-md`}>
                        <stat.icon className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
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
                  className="card-elevated p-6 hover:shadow-lg transition-shadow group"
                >
                  {/* رأس البطاقة */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-md">
                      <FiFileText className="text-white" size={24} />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteConfirm(index)}
                      className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity"
                      title="حذف"
                    >
                      <FiTrash2 size={18} />
                    </Button>
                  </div>

                  {/* معلومات الوصية */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                      <FiUser size={16} className="text-primary" />
                      {wasiyya.userInfo.fullName}
                    </h3>

                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                      <FiCalendar size={14} />
                      <span>{formatDate(wasiyya.createdAt)}</span>
                      <span className="text-xs">•</span>
                      <span className="text-xs">{formatTime(wasiyya.createdAt)}</span>
                    </div>

                    {wasiyya.updatedAt && wasiyya.updatedAt !== wasiyya.createdAt && (
                      <div className="text-xs text-muted-foreground mb-3">
                        آخر تعديل: {formatDate(wasiyya.updatedAt)}
                      </div>
                    )}
                  </div>

                  {/* ملخص المحتوى */}
                  <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-muted/50 rounded-xl">
                    <div className="flex items-center gap-2 text-sm">
                      <FiUsers size={14} className="text-green-500" />
                      <span className="text-foreground font-medium">{wasiyya.heirs.length}</span>
                      <span className="text-muted-foreground text-xs">ورثة</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiDollarSign size={14} className="text-blue-500" />
                      <span className="text-foreground font-medium">{wasiyya.debts.length}</span>
                      <span className="text-muted-foreground text-xs">ديون</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiHeart size={14} className="text-rose-500" />
                      <span className="text-foreground font-medium">{wasiyya.charities.length}</span>
                      <span className="text-muted-foreground text-xs">صدقات</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FiMessageSquare size={14} className="text-purple-500" />
                      <span className="text-foreground font-medium">{wasiyya.messages.length}</span>
                      <span className="text-muted-foreground text-xs">رسائل</span>
                    </div>
                  </div>

                  {/* أزرار الإجراءات */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(wasiyya)}
                      className="flex items-center justify-center gap-2 hover:bg-blue-50 dark:hover:bg-blue-950/20 hover:text-blue-600 hover:border-blue-200"
                    >
                      <FiEye size={16} />
                      عرض
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(index)}
                      className="flex items-center justify-center gap-2 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-600 hover:border-green-200"
                    >
                      <FiEdit2 size={16} />
                      تعديل
                    </Button>
                  </div>

                  {/* أزرار إضافية */}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handlePrint(wasiyya)}
                      className="text-xs"
                    >
                      <FiPrinter className="ml-1" size={14} />
                      طباعة
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownload(wasiyya)}
                      className="text-xs"
                    >
                      <FiDownload className="ml-1" size={14} />
                      تحميل PDF
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-32 h-32 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-6">
                <FiFileText className="text-muted-foreground" size={64} />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-3">لا توجد وصايا بعد</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
                ابدأ بإنشاء وصيتك الرقمية الأولى الآن واحفظ حقوقك ووصاياك
              </p>
              <Link to="/wizard">
                <Button className="btn-primary shadow-lg" size="lg">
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
            className="mt-12 p-8 bg-card rounded-2xl border border-border text-center"
          >
            <h3 className="text-2xl font-bold text-foreground mb-2">تواصل معنا</h3>
            <p className="text-muted-foreground mb-6">
              للاستفسار أو الدعم، تواصل معنا عبر منصات التواصل الاجتماعي
            </p>
            <div className="flex justify-center">
              <SocialLinks size="lg" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* نافذة عرض الوصية */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">عرض تفاصيل الوصية</DialogTitle>
            <DialogDescription>
              معاينة كاملة لمحتوى الوصية
            </DialogDescription>
          </DialogHeader>

          {selectedWasiyya && (
            <div className="space-y-6">
              {/* معلومات المستخدم */}
              <div className="p-4 bg-muted/50 rounded-xl">
                <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                  <FiUser className="text-primary" />
                  المعلومات الشخصية
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">الاسم:</span>
                    <p className="font-medium">{selectedWasiyya.userInfo.fullName}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">تاريخ الميلاد:</span>
                    <p className="font-medium">{selectedWasiyya.userInfo.birthDate}</p>
                  </div>
                  {selectedWasiyya.userInfo.phone && (
                    <div>
                      <span className="text-muted-foreground">الهاتف:</span>
                      <p className="font-medium">{selectedWasiyya.userInfo.phone}</p>
                    </div>
                  )}
                  {selectedWasiyya.userInfo.email && (
                    <div className="col-span-2">
                      <span className="text-muted-foreground">البريد الإلكتروني:</span>
                      <p className="font-medium">{selectedWasiyya.userInfo.email}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* الورثة */}
              {selectedWasiyya.heirs.length > 0 && (
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-xl">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <FiUsers className="text-green-500" />
                    الورثة ({selectedWasiyya.heirs.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedWasiyya.heirs.map((heir, idx) => (
                      <div key={idx} className="p-3 bg-card rounded-lg text-sm">
                        <p className="font-medium">{heir.name}</p>
                        <p className="text-muted-foreground">العلاقة: {heir.relationship}</p>
                        {heir.percentage && (
                          <p className="text-muted-foreground">النسبة: {heir.percentage}%</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* الديون */}
              {selectedWasiyya.debts.length > 0 && (
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <FiDollarSign className="text-blue-500" />
                    الديون والأمانات ({selectedWasiyya.debts.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedWasiyya.debts.map((debt, idx) => (
                      <div key={idx} className="p-3 bg-card rounded-lg text-sm">
                        <p className="font-medium">{debt.type}</p>
                        {debt.description && (
                          <p className="text-muted-foreground">{debt.description}</p>
                        )}
                        {debt.amount && (
                          <p className="text-muted-foreground">المبلغ: {debt.amount}</p>
                        )}
                        {debt.to && (
                          <p className="text-muted-foreground">
                            {debt.type === 'لي' ? 'المدين: ' : 'الدائن: '}{debt.to}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* الصدقات */}
              {selectedWasiyya.charities.length > 0 && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/20 rounded-xl">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <FiHeart className="text-rose-500" />
                    الصدقات الجارية ({selectedWasiyya.charities.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedWasiyya.charities.map((charity, idx) => (
                      <div key={idx} className="p-3 bg-card rounded-lg text-sm">
                        <p className="font-medium">{charity.type}</p>
                        {charity.description && (
                          <p className="text-muted-foreground">{charity.description}</p>
                        )}
                        {charity.amount && (
                          <p className="text-muted-foreground">المبلغ: {charity.amount}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* الرسائل */}
              {selectedWasiyya.messages.length > 0 && (
                <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-xl">
                  <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
                    <FiMessageSquare className="text-purple-500" />
                    الرسائل الشخصية ({selectedWasiyya.messages.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedWasiyya.messages.map((message, idx) => (
                      <div key={idx} className="p-3 bg-card rounded-lg text-sm">
                        <p className="font-medium mb-1">إلى: {message.to}</p>
                        <p className="text-muted-foreground">{message.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* نافذة تأكيد الحذف */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-500">
              <FiAlertCircle size={24} />
              تأكيد الحذف
            </DialogTitle>
            <DialogDescription className="text-base pt-4">
              هل أنت متأكد من حذف هذه الوصية؟ هذا الإجراء لا يمكن التراجع عنه.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              إلغاء
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-600"
            >
              <FiTrash2 className="ml-2" />
              حذف نهائياً
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Dashboard;