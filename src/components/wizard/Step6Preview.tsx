import { useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WasiyyaData, charityTypeLabels } from "@/types/wasiyya";
import { FiFileText, FiDownload, FiPrinter, FiCheck } from "react-icons/fi";
import { QRCodeSVG } from "qrcode.react";

interface Step6Props {
  data: WasiyyaData;
}

const Step6Preview = ({ data }: Step6Props) => {
  const printRef = useRef<HTMLDivElement>(null);

  // توليد رمز فريد للتحقق
  const verificationCode = `WASIYYA-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // سيتم تنفيذ تحميل PDF لاحقاً مع Backend
    alert("سيتم تفعيل تحميل PDF قريباً");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FiFileText className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">معاينة الوصية</h2>
        <p className="text-muted-foreground mt-2">راجع وصيتك قبل الحفظ</p>
      </div>

      {/* أزرار الإجراءات */}
      <div className="flex flex-wrap gap-3 justify-center">
        <Button onClick={handleDownload} className="btn-primary">
          <FiDownload className="ml-2" />
          تحميل PDF
        </Button>
        <Button onClick={handlePrint} variant="outline" className="btn-outline">
          <FiPrinter className="ml-2" />
          طباعة
        </Button>
      </div>

      {/* معاينة الوصية */}
      <div
        ref={printRef}
        className="bg-card rounded-2xl border border-border p-6 md:p-8 space-y-8 print:shadow-none"
      >
        {/* رأس الوصية */}
        <div className="text-center border-b border-border pb-6">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground text-3xl font-bold">و</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">الوصية الرقمية</h1>
          <p className="text-muted-foreground">بسم الله الرحمن الرحيم</p>
        </div>

        {/* البيانات الشخصية */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">
            البيانات الشخصية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-muted-foreground">الاسم: </span>
              <span className="font-medium text-foreground">{data.userInfo.fullName}</span>
            </div>
            <div>
              <span className="text-muted-foreground">تاريخ الميلاد: </span>
              <span className="font-medium text-foreground">{formatDate(data.userInfo.birthDate)}</span>
            </div>
            {data.userInfo.phone && (
              <div>
                <span className="text-muted-foreground">الهاتف: </span>
                <span className="font-medium text-foreground" dir="ltr">{data.userInfo.phone}</span>
              </div>
            )}
          </div>
        </section>

        {/* الورثة */}
        {data.heirs.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">
              الورثة والمستفيدون
            </h3>
            <div className="space-y-3">
              {data.heirs.map((heir) => (
                <div
                  key={heir.id}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-xl"
                >
                  <div>
                    <span className="font-medium text-foreground">{heir.name}</span>
                    <span className="text-muted-foreground"> ({heir.relationship})</span>
                  </div>
                  <span className="text-primary font-bold">{heir.percentage}%</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* الديون والأمانات */}
        {data.debts.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">
              الديون والأمانات
            </h3>
            <div className="space-y-3">
              {data.debts.map((debt) => (
                <div
                  key={debt.id}
                  className={`p-3 rounded-xl ${
                    debt.type === "debt"
                      ? "bg-destructive/5 border border-destructive/20"
                      : "bg-secondary/10 border border-secondary/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-foreground">{debt.description}</span>
                      <p className="text-sm text-muted-foreground">
                        {debt.type === "debt" ? "دين لـ" : "أمانة لـ"} {debt.creditor}
                      </p>
                    </div>
                    {debt.amount > 0 && (
                      <span className="font-bold text-foreground">
                        {debt.amount.toLocaleString("ar-SA")} ريال
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* الصدقات الجارية */}
        {data.charities.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">
              الصدقات الجارية
            </h3>
            <div className="space-y-3">
              {data.charities.map((charity) => (
                <div
                  key={charity.id}
                  className="p-3 bg-primary/5 rounded-xl border border-primary/20"
                >
                  <div className="font-medium text-foreground">{charityTypeLabels[charity.type]}</div>
                  <p className="text-sm text-muted-foreground">{charity.description}</p>
                  {charity.amount && (
                    <p className="text-sm text-primary mt-1">
                      {charity.amount.toLocaleString("ar-SA")} ريال
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* الرسائل الأخلاقية */}
        {data.messages.length > 0 && (
          <section className="space-y-4">
            <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2">
              الرسائل والوصايا
            </h3>
            <div className="space-y-4">
              {data.messages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 bg-secondary/10 rounded-xl border border-secondary/20"
                >
                  <div className="font-medium text-secondary mb-2">إلى: {msg.recipient}</div>
                  <p className="text-foreground leading-relaxed">{msg.message}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* رمز التحقق و QR */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">رمز التحقق</p>
            <p className="font-mono text-primary font-bold">{verificationCode}</p>
            <p className="text-xs text-muted-foreground mt-2">
              تاريخ الإنشاء: {formatDate(new Date().toISOString())}
            </p>
          </div>
          <div className="p-3 bg-card rounded-xl border border-border">
            <QRCodeSVG
              value={verificationCode}
              size={100}
              level="H"
              bgColor="transparent"
              fgColor="hsl(122, 39%, 49%)"
            />
          </div>
        </div>
      </div>

      {/* رسالة نجاح */}
      <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-xl border border-primary/20">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <FiCheck className="text-primary-foreground" size={20} />
        </div>
        <div>
          <p className="font-medium text-foreground">تم إنشاء وصيتك بنجاح!</p>
          <p className="text-sm text-muted-foreground">
            يمكنك الآن تحميلها أو طباعتها للاحتفاظ بها
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Step6Preview;
