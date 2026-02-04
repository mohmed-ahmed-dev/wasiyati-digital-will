import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Charity, charityTypeLabels } from "@/types/wasiyya";
import { FiHeart, FiPlus, FiTrash2 } from "react-icons/fi";

interface Step4Props {
  data: Charity[];
  onChange: (data: Charity[]) => void;
}

const Step4Charities = ({ data, onChange }: Step4Props) => {
  const [newCharity, setNewCharity] = useState<Partial<Charity>>({
    type: "orphan",
    description: "",
    amount: undefined,
  });

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addCharity = () => {
    if (newCharity.description) {
      const charity: Charity = {
        id: generateId(),
        type: newCharity.type as Charity["type"],
        description: newCharity.description,
        amount: newCharity.amount,
      };
      onChange([...data, charity]);
      setNewCharity({ type: "orphan", description: "", amount: undefined });
    }
  };

  const removeCharity = (id: string) => {
    onChange(data.filter((c) => c.id !== id));
  };

  const charityIcons: Record<Charity["type"], string> = {
    orphan: "👶",
    mosque: "🕌",
    school: "🏫",
    hospital: "🏥",
    other: "💝",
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
          <FiHeart className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">الصدقات الجارية</h2>
        <p className="text-muted-foreground mt-2">أضف صدقاتك الجارية التي ترغب في إتمامها (اختياري)</p>
      </div>

      {/* قائمة الصدقات */}
      {data.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">الصدقات المضافة</h3>
          {data.map((charity, index) => (
            <motion.div
              key={charity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/20"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{charityIcons[charity.type]}</span>
                <div>
                  <p className="font-medium text-foreground">{charityTypeLabels[charity.type]}</p>
                  <p className="text-sm text-muted-foreground">{charity.description}</p>
                  {charity.amount && (
                    <p className="text-sm text-primary">
                      {charity.amount.toLocaleString("ar-SA")} ريال
                    </p>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeCharity(charity.id)}
                className="text-destructive hover:bg-destructive/10"
              >
                <FiTrash2 size={18} />
              </Button>
            </motion.div>
          ))}
        </div>
      )}

      {/* إضافة صدقة جديدة */}
      <div className="p-5 bg-card border border-border rounded-2xl space-y-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <FiPlus className="text-primary" />
          إضافة صدقة جارية
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* نوع الصدقة */}
          <div className="space-y-2">
            <Label className="text-foreground">نوع الصدقة</Label>
            <Select
              value={newCharity.type || "orphan"}
              onValueChange={(value) => setNewCharity({ ...newCharity, type: value as Charity["type"] })}
            >
              <SelectTrigger className="input-field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(charityTypeLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {charityIcons[key as Charity["type"]]} {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* المبلغ */}
          <div className="space-y-2">
            <Label className="text-foreground">
              المبلغ (ريال) <span className="text-muted-foreground text-sm">(اختياري)</span>
            </Label>
            <Input
              type="number"
              min="0"
              placeholder="0"
              value={newCharity.amount || ""}
              onChange={(e) => setNewCharity({ ...newCharity, amount: e.target.value ? Number(e.target.value) : undefined })}
              className="input-field"
              dir="ltr"
            />
          </div>
        </div>

        {/* الوصف */}
        <div className="space-y-2">
          <Label className="text-foreground">التفاصيل</Label>
          <Textarea
            placeholder="اكتب تفاصيل الصدقة..."
            value={newCharity.description || ""}
            onChange={(e) => setNewCharity({ ...newCharity, description: e.target.value })}
            className="input-field min-h-[80px]"
          />
        </div>

        <Button
          onClick={addCharity}
          disabled={!newCharity.description}
          className="w-full btn-primary"
        >
          <FiPlus className="ml-2" />
          إضافة الصدقة
        </Button>
      </div>

      {/* ملاحظة */}
      <p className="text-center text-muted-foreground text-sm">
        هذه الخطوة اختيارية، يمكنك تخطيها إذا لم ترغب في إضافة صدقات
      </p>
    </motion.div>
  );
};

export default Step4Charities;
