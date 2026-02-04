import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heir, relationshipOptions } from "@/types/wasiyya";
import { FiUsers, FiPlus, FiTrash2, FiPercent } from "react-icons/fi";

interface Step2Props {
  data: Heir[];
  onChange: (data: Heir[]) => void;
}

const Step2Heirs = ({ data, onChange }: Step2Props) => {
  const [newHeir, setNewHeir] = useState<Partial<Heir>>({
    name: "",
    relationship: "",
    percentage: 0,
  });

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addHeir = () => {
    if (newHeir.name && newHeir.relationship) {
      const heir: Heir = {
        id: generateId(),
        name: newHeir.name,
        relationship: newHeir.relationship,
        percentage: newHeir.percentage || 0,
      };
      onChange([...data, heir]);
      setNewHeir({ name: "", relationship: "", percentage: 0 });
    }
  };

  const removeHeir = (id: string) => {
    onChange(data.filter((h) => h.id !== id));
  };

  const totalPercentage = data.reduce((sum, h) => sum + h.percentage, 0);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <FiUsers className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">الورثة والمستفيدون</h2>
        <p className="text-muted-foreground mt-2">أضف الورثة وحدد نسبة كل منهم</p>
      </div>

      {/* قائمة الورثة الحاليين */}
      {data.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">الورثة المضافون</h3>
          {data.map((heir, index) => (
            <motion.div
              key={heir.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border"
            >
              <div className="flex-1">
                <p className="font-medium text-foreground">{heir.name}</p>
                <p className="text-sm text-muted-foreground">
                  {heir.relationship} - {heir.percentage}%
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeHeir(heir.id)}
                className="text-destructive hover:bg-destructive/10"
              >
                <FiTrash2 size={18} />
              </Button>
            </motion.div>
          ))}
          
          {/* إجمالي النسب */}
          <div className={`p-3 rounded-xl text-center font-medium ${
            totalPercentage === 100 
              ? "bg-primary/10 text-primary" 
              : totalPercentage > 100 
              ? "bg-destructive/10 text-destructive"
              : "bg-secondary/10 text-secondary"
          }`}>
            إجمالي النسب: {totalPercentage}%
            {totalPercentage !== 100 && (
              <span className="block text-sm font-normal">
                {totalPercentage > 100 ? "النسب تتجاوز 100%" : `المتبقي: ${100 - totalPercentage}%`}
              </span>
            )}
          </div>
        </div>
      )}

      {/* إضافة وارث جديد */}
      <div className="p-5 bg-card border border-border rounded-2xl space-y-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <FiPlus className="text-primary" />
          إضافة وارث جديد
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* الاسم */}
          <div className="space-y-2">
            <Label className="text-foreground">الاسم</Label>
            <Input
              type="text"
              placeholder="اسم الوارث"
              value={newHeir.name || ""}
              onChange={(e) => setNewHeir({ ...newHeir, name: e.target.value })}
              className="input-field"
            />
          </div>

          {/* صلة القرابة */}
          <div className="space-y-2">
            <Label className="text-foreground">صلة القرابة</Label>
            <Select
              value={newHeir.relationship || ""}
              onValueChange={(value) => setNewHeir({ ...newHeir, relationship: value })}
            >
              <SelectTrigger className="input-field">
                <SelectValue placeholder="اختر صلة القرابة" />
              </SelectTrigger>
              <SelectContent>
                {relationshipOptions.map((rel) => (
                  <SelectItem key={rel} value={rel}>
                    {rel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* النسبة */}
          <div className="space-y-2">
            <Label className="text-foreground">النسبة %</Label>
            <div className="relative">
              <Input
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={newHeir.percentage || ""}
                onChange={(e) => setNewHeir({ ...newHeir, percentage: Number(e.target.value) })}
                className="input-field pl-10"
              />
              <FiPercent className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>

        <Button
          onClick={addHeir}
          disabled={!newHeir.name || !newHeir.relationship}
          className="w-full btn-primary"
        >
          <FiPlus className="ml-2" />
          إضافة الوارث
        </Button>
      </div>
    </motion.div>
  );
};

export default Step2Heirs;
