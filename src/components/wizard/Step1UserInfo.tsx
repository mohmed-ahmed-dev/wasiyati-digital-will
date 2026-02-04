import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserInfo } from "@/types/wasiyya";
import { FiUser, FiCalendar, FiPhone } from "react-icons/fi";

interface Step1Props {
  data: UserInfo;
  onChange: (data: UserInfo) => void;
}

const Step1UserInfo = ({ data, onChange }: Step1Props) => {
  const handleChange = (field: keyof UserInfo, value: string) => {
    onChange({ ...data, [field]: value });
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
          <FiUser className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">البيانات الشخصية</h2>
        <p className="text-muted-foreground mt-2">أدخل معلوماتك الأساسية</p>
      </div>

      <div className="space-y-5">
        {/* الاسم الكامل */}
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-foreground font-medium">
            الاسم الكامل <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <FiUser className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="fullName"
              type="text"
              placeholder="أدخل اسمك الكامل"
              value={data.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className="input-field pr-12"
            />
          </div>
        </div>

        {/* تاريخ الميلاد */}
        <div className="space-y-2">
          <Label htmlFor="birthDate" className="text-foreground font-medium">
            تاريخ الميلاد <span className="text-destructive">*</span>
          </Label>
          <div className="relative">
            <FiCalendar className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="birthDate"
              type="date"
              value={data.birthDate}
              onChange={(e) => handleChange("birthDate", e.target.value)}
              className="input-field pr-12"
            />
          </div>
        </div>

        {/* رقم الهاتف */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-foreground font-medium">
            رقم الهاتف <span className="text-muted-foreground text-sm">(اختياري)</span>
          </Label>
          <div className="relative">
            <FiPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="أدخل رقم الهاتف"
              value={data.phone || ""}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="input-field pr-12"
              dir="ltr"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Step1UserInfo;
