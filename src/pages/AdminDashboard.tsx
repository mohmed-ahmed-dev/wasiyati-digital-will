import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { WasiyyaData, charityTypeLabels } from "@/types/wasiyya";
import {
  FiUsers,
  FiFileText,
  FiHeart,
  FiDollarSign,
  FiMessageSquare,
  FiTrendingUp,
  FiCalendar,
  FiShield,
  FiPieChart,
  FiBarChart2,
  FiActivity,
  FiUserCheck,
  FiAlertCircle,
  FiArrowLeft,
  FiSearch,
  FiEye,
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
import { Input } from "@/components/ui/input";

// بيانات محاكاة للمستخدمين المسجلين
interface RegisteredUser {
  email: string;
  registeredAt: string;
  wasiyyaCount: number;
  lastActive: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [wasiyyas, setWasiyyas] = useState<WasiyyaData[]>([]);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWasiyya, setSelectedWasiyya] = useState<WasiyyaData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "wasiyyas">("overview");

  // التحقق من صلاحية الأدمن (محاكاة)
  const isAdmin = user?.email === "admin@wasiyati.com";

  useEffect(() => {
    if (!isAdmin) {
      toast.error("ليس لديك صلاحية الوصول لهذه الصفحة");
      navigate("/dashboard");
      return;
    }
    loadData();
  }, [isAdmin, navigate]);

  const loadData = () => {
    // تحميل الوصايا من localStorage
    const savedWasiyyas: WasiyyaData[] = JSON.parse(localStorage.getItem("wasiyyas") || "[]");
    setWasiyyas(savedWasiyyas);

    // محاكاة بيانات المستخدمين المسجلين
    const mockUsers: RegisteredUser[] = [
      {
        email: "ahmed@example.com",
        registeredAt: "2025-12-01T10:30:00",
        wasiyyaCount: 2,
        lastActive: "2026-02-07T14:20:00",
      },
      {
        email: "fatima@example.com",
        registeredAt: "2025-12-15T08:00:00",
        wasiyyaCount: 1,
        lastActive: "2026-02-05T09:45:00",
      },
      {
        email: "omar@example.com",
        registeredAt: "2026-01-05T16:00:00",
        wasiyyaCount: 3,
        lastActive: "2026-02-08T11:00:00",
      },
      {
        email: "khadija@example.com",
        registeredAt: "2026-01-20T12:00:00",
        wasiyyaCount: 0,
        lastActive: "2026-01-25T10:30:00",
      },
      {
        email: "youssef@example.com",
        registeredAt: "2026-02-01T09:15:00",
        wasiyyaCount: 1,
        lastActive: "2026-02-06T17:00:00",
      },
    ];

    // إضافة المستخدم الحالي إذا كان مسجلاً
    const currentUserData = localStorage.getItem("user_data");
    if (currentUserData) {
      const current = JSON.parse(currentUserData);
      if (!mockUsers.find((u) => u.email === current.email)) {
        mockUsers.push({
          email: current.email,
          registeredAt: new Date().toISOString(),
          wasiyyaCount: savedWasiyyas.length,
          lastActive: new Date().toISOString(),
        });
      }
    }

    setRegisteredUsers(mockUsers);
  };

  // حساب الإحصائيات
  const stats = useMemo(() => {
    const totalUsers = registeredUsers.length;
    const totalWasiyyas = wasiyyas.length;
    const totalHeirs = wasiyyas.reduce((sum, w) => sum + w.heirs.length, 0);
    const totalDebts = wasiyyas.reduce((sum, w) => sum + w.debts.length, 0);
    const totalCharities = wasiyyas.reduce((sum, w) => sum + w.charities.length, 0);
    const totalMessages = wasiyyas.reduce((sum, w) => sum + w.messages.length, 0);
    const totalDebtAmount = wasiyyas.reduce(
      (sum, w) => sum + w.debts.reduce((s, d) => s + (d.amount || 0), 0),
      0
    );
    const totalCharityAmount = wasiyyas.reduce(
      (sum, w) => sum + w.charities.reduce((s, c) => s + (c.amount || 0), 0),
      0
    );
    const activeUsers = registeredUsers.filter((u) => u.wasiyyaCount > 0).length;

    return {
      totalUsers,
      totalWasiyyas,
      totalHeirs,
      totalDebts,
      totalCharities,
      totalMessages,
      totalDebtAmount,
      totalCharityAmount,
      activeUsers,
    };
  }, [wasiyyas, registeredUsers]);

  // توزيع أنواع الصدقات
  const charityDistribution = useMemo(() => {
    const dist: Record<string, number> = {};
    wasiyyas.forEach((w) =>
      w.charities.forEach((c) => {
        const label = charityTypeLabels[c.type] || c.type;
        dist[label] = (dist[label] || 0) + 1;
      })
    );
    return dist;
  }, [wasiyyas]);

  // توزيع صلات القرابة
  const relationshipDistribution = useMemo(() => {
    const dist: Record<string, number> = {};
    wasiyyas.forEach((w) =>
      w.heirs.forEach((h) => {
        dist[h.relationship] = (dist[h.relationship] || 0) + 1;
      })
    );
    return dist;
  }, [wasiyyas]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredUsers = registeredUsers.filter((u) =>
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAdmin) return null;

  const statCards = [
    {
      icon: FiUsers,
      label: "المستخدمون المسجلون",
      value: stats.totalUsers,
      subLabel: `${stats.activeUsers} نشط`,
      gradient: "from-blue-500 to-blue-600",
      bgLight: "bg-blue-50 dark:bg-blue-950/20",
    },
    {
      icon: FiFileText,
      label: "إجمالي الوصايا",
      value: stats.totalWasiyyas,
      subLabel: "وصية مُنشأة",
      gradient: "from-emerald-500 to-emerald-600",
      bgLight: "bg-emerald-50 dark:bg-emerald-950/20",
    },
    {
      icon: FiUserCheck,
      label: "إجمالي الورثة",
      value: stats.totalHeirs,
      subLabel: "وريث مُسجَّل",
      gradient: "from-teal-500 to-teal-600",
      bgLight: "bg-teal-50 dark:bg-teal-950/20",
    },
    {
      icon: FiDollarSign,
      label: "الديون والأمانات",
      value: stats.totalDebts,
      subLabel: stats.totalDebtAmount > 0 ? `${stats.totalDebtAmount.toLocaleString("ar-SA")} ر.س` : "لا توجد مبالغ",
      gradient: "from-amber-500 to-amber-600",
      bgLight: "bg-amber-50 dark:bg-amber-950/20",
    },
    {
      icon: FiHeart,
      label: "الصدقات الجارية",
      value: stats.totalCharities,
      subLabel: stats.totalCharityAmount > 0 ? `${stats.totalCharityAmount.toLocaleString("ar-SA")} ر.س` : "صدقة",
      gradient: "from-rose-500 to-rose-600",
      bgLight: "bg-rose-50 dark:bg-rose-950/20",
    },
    {
      icon: FiMessageSquare,
      label: "الرسائل الأخلاقية",
      value: stats.totalMessages,
      subLabel: "رسالة شخصية",
      gradient: "from-purple-500 to-purple-600",
      bgLight: "bg-purple-50 dark:bg-purple-950/20",
    },
  ];

  const tabs = [
    { id: "overview" as const, label: "نظرة عامة", icon: FiPieChart },
    { id: "users" as const, label: "المستخدمون", icon: FiUsers },
    { id: "wasiyyas" as const, label: "الوصايا", icon: FiFileText },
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
                  <FiShield className="text-primary-foreground" size={24} />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground">لوحة تحكم الأدمن</h1>
                  <p className="text-muted-foreground mt-1">مراقبة وإدارة منصة وصيتي الرقمية</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2"
              >
                <FiArrowLeft size={16} />
                العودة للوحة المستخدم
              </Button>
            </div>
          </motion.div>

          {/* التبويبات */}
          <div className="flex gap-2 mb-8 border-b border-border pb-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-t-xl font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-card text-primary border-b-2 border-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* محتوى التبويبات */}
          {activeTab === "overview" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* بطاقات الإحصائيات */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="card-elevated p-6"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-md`}
                      >
                        <stat.icon className="text-white" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-xs text-muted-foreground/70 mt-0.5">{stat.subLabel}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* رسوم بيانية مبسطة */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* توزيع صلات القرابة */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="card-elevated p-6"
                >
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <FiBarChart2 className="text-primary" />
                    توزيع صلات القرابة
                  </h3>
                  {Object.keys(relationshipDistribution).length > 0 ? (
                    <div className="space-y-3">
                      {Object.entries(relationshipDistribution)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 8)
                        .map(([relation, count]) => {
                          const maxCount = Math.max(...Object.values(relationshipDistribution));
                          const percentage = (count / maxCount) * 100;
                          return (
                            <div key={relation} className="flex items-center gap-3">
                              <span className="text-sm text-foreground w-20 text-left">{relation}</span>
                              <div className="flex-1 h-7 bg-muted rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{ duration: 0.8, delay: 0.5 }}
                                  className="h-full bg-gradient-to-l from-primary to-primary/70 rounded-full flex items-center justify-end px-2"
                                >
                                  <span className="text-xs text-primary-foreground font-bold">{count}</span>
                                </motion.div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">لا توجد بيانات بعد</p>
                  )}
                </motion.div>

                {/* توزيع أنواع الصدقات */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="card-elevated p-6"
                >
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <FiHeart className="text-rose-500" />
                    توزيع الصدقات الجارية
                  </h3>
                  {Object.keys(charityDistribution).length > 0 ? (
                    <div className="space-y-3">
                      {Object.entries(charityDistribution)
                        .sort((a, b) => b[1] - a[1])
                        .map(([type, count]) => {
                          const maxCount = Math.max(...Object.values(charityDistribution));
                          const percentage = (count / maxCount) * 100;
                          return (
                            <div key={type} className="flex items-center gap-3">
                              <span className="text-sm text-foreground w-28 text-left">{type}</span>
                              <div className="flex-1 h-7 bg-muted rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{ duration: 0.8, delay: 0.6 }}
                                  className="h-full bg-gradient-to-l from-rose-500 to-rose-400 rounded-full flex items-center justify-end px-2"
                                >
                                  <span className="text-xs text-white font-bold">{count}</span>
                                </motion.div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">لا توجد صدقات بعد</p>
                  )}
                </motion.div>
              </div>

              {/* ملخص النشاط */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="card-elevated p-6"
              >
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <FiActivity className="text-primary" />
                  ملخص نشاط المنصة
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-xl">
                    <FiTrendingUp className="mx-auto text-primary mb-2" size={24} />
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalWasiyyas > 0
                        ? (stats.totalHeirs / stats.totalWasiyyas).toFixed(1)
                        : "0"}
                    </p>
                    <p className="text-xs text-muted-foreground">متوسط الورثة لكل وصية</p>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-xl">
                    <FiDollarSign className="mx-auto text-amber-500 mb-2" size={24} />
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalWasiyyas > 0
                        ? (stats.totalDebts / stats.totalWasiyyas).toFixed(1)
                        : "0"}
                    </p>
                    <p className="text-xs text-muted-foreground">متوسط الديون لكل وصية</p>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-xl">
                    <FiHeart className="mx-auto text-rose-500 mb-2" size={24} />
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalUsers > 0
                        ? ((stats.activeUsers / stats.totalUsers) * 100).toFixed(0)
                        : "0"}%
                    </p>
                    <p className="text-xs text-muted-foreground">نسبة المستخدمين النشطين</p>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-xl">
                    <FiMessageSquare className="mx-auto text-purple-500 mb-2" size={24} />
                    <p className="text-2xl font-bold text-foreground">
                      {stats.totalWasiyyas > 0
                        ? (stats.totalMessages / stats.totalWasiyyas).toFixed(1)
                        : "0"}
                    </p>
                    <p className="text-xs text-muted-foreground">متوسط الرسائل لكل وصية</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === "users" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* بحث المستخدمين */}
              <div className="mb-6">
                <div className="relative max-w-md">
                  <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <Input
                    placeholder="البحث عن مستخدم بالبريد الإلكتروني..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>

              {/* جدول المستخدمين */}
              <div className="card-elevated overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/50 border-b border-border">
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">#</th>
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">البريد الإلكتروني</th>
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">تاريخ التسجيل</th>
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">عدد الوصايا</th>
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">آخر نشاط</th>
                        <th className="text-right px-6 py-4 text-sm font-bold text-foreground">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user, index) => (
                        <motion.tr
                          key={user.email}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-muted-foreground">{index + 1}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center">
                                <span className="text-primary-foreground text-sm font-bold">
                                  {user.email.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <span className="text-sm font-medium text-foreground">{user.email}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            {formatDate(user.registeredAt)}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                              <FiFileText size={14} />
                              {user.wasiyyaCount}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            {formatDate(user.lastActive)}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                user.wasiyyaCount > 0
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                                  : "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                              }`}
                            >
                              {user.wasiyyaCount > 0 ? "نشط" : "غير نشط"}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredUsers.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    <FiAlertCircle className="mx-auto mb-3" size={32} />
                    <p>لا توجد نتائج للبحث</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "wasiyyas" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {wasiyyas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wasiyyas.map((wasiyya, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="card-elevated p-6"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
                          <FiFileText className="text-primary-foreground" size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-foreground">{wasiyya.userInfo.fullName}</h4>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <FiCalendar size={12} />
                            {wasiyya.createdAt ? formatDateTime(wasiyya.createdAt) : "غير محدد"}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                        <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <FiUsers size={14} className="text-primary" />
                          <span className="text-foreground font-medium">{wasiyya.heirs.length}</span>
                          <span className="text-muted-foreground text-xs">ورثة</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <FiDollarSign size={14} className="text-amber-500" />
                          <span className="text-foreground font-medium">{wasiyya.debts.length}</span>
                          <span className="text-muted-foreground text-xs">ديون</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <FiHeart size={14} className="text-rose-500" />
                          <span className="text-foreground font-medium">{wasiyya.charities.length}</span>
                          <span className="text-muted-foreground text-xs">صدقات</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <FiMessageSquare size={14} className="text-purple-500" />
                          <span className="text-foreground font-medium">{wasiyya.messages.length}</span>
                          <span className="text-muted-foreground text-xs">رسائل</span>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedWasiyya(wasiyya);
                          setViewDialogOpen(true);
                        }}
                        className="w-full flex items-center justify-center gap-2"
                      >
                        <FiEye size={16} />
                        عرض التفاصيل
                      </Button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-24 h-24 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-4">
                    <FiFileText className="text-muted-foreground" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">لا توجد وصايا بعد</h3>
                  <p className="text-muted-foreground">لم يتم إنشاء أي وصية على المنصة حتى الآن</p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* نافذة عرض تفاصيل الوصية */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">تفاصيل الوصية</DialogTitle>
            <DialogDescription>
              معاينة كاملة - {selectedWasiyya?.userInfo.fullName}
            </DialogDescription>
          </DialogHeader>

          {selectedWasiyya && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-bold text-foreground mb-2">المعلومات الشخصية</h4>
                <p className="text-sm"><span className="text-muted-foreground">الاسم:</span> {selectedWasiyya.userInfo.fullName}</p>
                <p className="text-sm"><span className="text-muted-foreground">تاريخ الميلاد:</span> {selectedWasiyya.userInfo.birthDate}</p>
                {selectedWasiyya.userInfo.phone && (
                  <p className="text-sm"><span className="text-muted-foreground">الهاتف:</span> {selectedWasiyya.userInfo.phone}</p>
                )}
              </div>

              {selectedWasiyya.heirs.length > 0 && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl">
                  <h4 className="font-bold text-foreground mb-2">الورثة ({selectedWasiyya.heirs.length})</h4>
                  {selectedWasiyya.heirs.map((h, i) => (
                    <p key={i} className="text-sm">{h.name} - {h.relationship} ({h.percentage}%)</p>
                  ))}
                </div>
              )}

              {selectedWasiyya.debts.length > 0 && (
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
                  <h4 className="font-bold text-foreground mb-2">الديون ({selectedWasiyya.debts.length})</h4>
                  {selectedWasiyya.debts.map((d, i) => (
                    <p key={i} className="text-sm">
                      {d.type === "debt" ? "دين" : "أمانة"}: {d.description} - {d.creditor} ({d.amount})
                    </p>
                  ))}
                </div>
              )}

              {selectedWasiyya.charities.length > 0 && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/20 rounded-xl">
                  <h4 className="font-bold text-foreground mb-2">الصدقات ({selectedWasiyya.charities.length})</h4>
                  {selectedWasiyya.charities.map((c, i) => (
                    <p key={i} className="text-sm">{charityTypeLabels[c.type]}: {c.description}</p>
                  ))}
                </div>
              )}

              {selectedWasiyya.messages.length > 0 && (
                <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-xl">
                  <h4 className="font-bold text-foreground mb-2">الرسائل ({selectedWasiyya.messages.length})</h4>
                  {selectedWasiyya.messages.map((m, i) => (
                    <div key={i} className="text-sm mb-2">
                      <span className="font-medium">إلى {m.recipient}:</span> {m.message}
                    </div>
                  ))}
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
    </Layout>
  );
};

export default AdminDashboard;
