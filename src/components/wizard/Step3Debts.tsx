import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Debt } from "@/types/wasiyya";
import { FiDollarSign, FiPlus, FiTrash2 } from "react-icons/fi";

interface Step3Props {
  data: Debt[];
  onChange: (data: Debt[]) => void;
}

const Step3Debts = ({ data, onChange }: Step3Props) => {
  const [newDebt, setNewDebt] = useState<Partial<Debt>>({
    description: "",
    amount: 0,
    type: "debt",
    creditor: "",
  });

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addDebt = () => {
    if (newDebt.description && newDebt.creditor) {
      const debt: Debt = {
        id: generateId(),
        description: newDebt.description,
        amount: newDebt.amount || 0,
        type: newDebt.type as "debt" | "trust",
        creditor: newDebt.creditor,
      };
      onChange([...data, debt]);
      setNewDebt({ description: "", amount: 0, type: "debt", creditor: "" });
    }
  };

  const removeDebt = (id: string) => {
    onChange(data.filter((d) => d.id !== id));
  };

  const debts = data.filter((d) => d.type === "debt");
  const trusts = data.filter((d) => d.type === "trust");

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FiDollarSign className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">الديون والأمانات</h2>
        <p className="text-muted-foreground mt-2">وثّق الديون والأمانات التي عليك</p>
      </div>

      {/* قائمة الديون والأمانات */}
      {data.length > 0 && (
        <div className="space-y-4">
          {/* الديون */}
          {debts.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">الديون</h3>
              {debts.map((debt, index) => (
                <motion.div
                  key={debt.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-destructive/5 rounded-xl border border-destructive/20"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{debt.description}</p>
                    <p className="text-sm text-muted-foreground">
                      لـ {debt.creditor} - {debt.amount.toLocaleString("ar-SA")} ريال
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeDebt(debt.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <FiTrash2 size={18} />
                  </Button>
                </motion.div>
              ))}
            </div>
          )}

          {/* الأمانات */}
          {trusts.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground">الأمانات</h3>
              {trusts.map((trust, index) => (
                <motion.div
                  key={trust.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-secondary/10 rounded-xl border border-secondary/20"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{trust.description}</p>
                    <p className="text-sm text-muted-foreground">
                      لـ {trust.creditor}
                      {trust.amount > 0 && ` - ${trust.amount.toLocaleString("ar-SA")} ريال`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeDebt(trust.id)}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <FiTrash2 size={18} />
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* إضافة دين أو أمانة جديدة */}
      <div className="p-5 bg-card border border-border rounded-2xl space-y-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <FiPlus className="text-primary" />
          إضافة دين أو أمانة
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* النوع */}
          <div className="space-y-2">
            <Label className="text-foreground">النوع</Label>
            <Select
              value={newDebt.type || "debt"}
              onValueChange={(value) => setNewDebt({ ...newDebt, type: value as "debt" | "trust" })}
            >
              <SelectTrigger className="input-field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="debt">دين</SelectItem>
                <SelectItem value="trust">أمانة</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* المبلغ */}
          <div className="space-y-2">
            <Label className="text-foreground">المبلغ (ريال)</Label>
            <Input
              type="number"
              min="0"
              placeholder="0"
              value={newDebt.amount || ""}
              onChange={(e) => setNewDebt({ ...newDebt, amount: Number(e.target.value) })}
              className="input-field"
              dir="ltr"
            />
          </div>

          {/* الدائن / صاحب الأمانة */}
          <div className="space-y-2">
            <Label className="text-foreground">
              {newDebt.type === "trust" ? "صاحب الأمانة" : "الدائن"}
            </Label>
            <Input
              type="text"
              placeholder="الاسم"
              value={newDebt.creditor || ""}
              onChange={(e) => setNewDebt({ ...newDebt, creditor: e.target.value })}
              className="input-field"
            />
          </div>
        </div>

        {/* الوصف */}
        <div className="space-y-2">
          <Label className="text-foreground">الوصف</Label>
          <Textarea
            placeholder="اكتب وصفاً مختصراً..."
            value={newDebt.description || ""}
            onChange={(e) => setNewDebt({ ...newDebt, description: e.target.value })}
            className="input-field min-h-[80px]"
          />
        </div>

        <Button
          onClick={addDebt}
          disabled={!newDebt.description || !newDebt.creditor}
          className="w-full btn-primary"
        >
          <FiPlus className="ml-2" />
          إضافة
        </Button>
      </div>

      {/* ملاحظة */}
      {data.length === 0 && (
        <p className="text-center text-muted-foreground text-sm">
          إذا لم يكن لديك ديون أو أمانات، يمكنك تخطي هذه الخطوة
        </p>
      )}
    </motion.div>
  );
};

export default Step3Debts;
