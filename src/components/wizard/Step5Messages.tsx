import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { EthicalMessage } from "@/types/wasiyya";
import { FiMessageCircle, FiPlus, FiTrash2 } from "react-icons/fi";

interface Step5Props {
  data: EthicalMessage[];
  onChange: (data: EthicalMessage[]) => void;
}

const Step5Messages = ({ data, onChange }: Step5Props) => {
  const [newMessage, setNewMessage] = useState<Partial<EthicalMessage>>({
    recipient: "",
    message: "",
  });

  const generateId = () => Math.random().toString(36).substring(2, 9);

  const addMessage = () => {
    if (newMessage.recipient && newMessage.message) {
      const message: EthicalMessage = {
        id: generateId(),
        recipient: newMessage.recipient,
        message: newMessage.message,
      };
      onChange([...data, message]);
      setNewMessage({ recipient: "", message: "" });
    }
  };

  const removeMessage = (id: string) => {
    onChange(data.filter((m) => m.id !== id));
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
          <FiMessageCircle className="text-primary" size={32} />
        </div>
        <h2 className="text-2xl font-bold text-foreground">الرسائل الأخلاقية</h2>
        <p className="text-muted-foreground mt-2">اترك رسائل ووصايا لأحبائك (اختياري)</p>
      </div>

      {/* قائمة الرسائل */}
      {data.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">الرسائل المضافة</h3>
          {data.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-secondary/10 rounded-xl border border-secondary/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="font-medium text-secondary mb-1">إلى: {msg.recipient}</p>
                  <p className="text-foreground text-sm leading-relaxed">{msg.message}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeMessage(msg.id)}
                  className="text-destructive hover:bg-destructive/10 shrink-0"
                >
                  <FiTrash2 size={18} />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* إضافة رسالة جديدة */}
      <div className="p-5 bg-card border border-border rounded-2xl space-y-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <FiPlus className="text-primary" />
          إضافة رسالة
        </h3>

        {/* المستلم */}
        <div className="space-y-2">
          <Label className="text-foreground">الموجهة إلى</Label>
          <Input
            type="text"
            placeholder="اسم الشخص أو الجهة"
            value={newMessage.recipient || ""}
            onChange={(e) => setNewMessage({ ...newMessage, recipient: e.target.value })}
            className="input-field"
          />
        </div>

        {/* الرسالة */}
        <div className="space-y-2">
          <Label className="text-foreground">نص الرسالة</Label>
          <Textarea
            placeholder="اكتب رسالتك هنا..."
            value={newMessage.message || ""}
            onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
            className="input-field min-h-[120px]"
          />
        </div>

        <Button
          onClick={addMessage}
          disabled={!newMessage.recipient || !newMessage.message}
          className="w-full btn-primary"
        >
          <FiPlus className="ml-2" />
          إضافة الرسالة
        </Button>
      </div>

      {/* أمثلة */}
      <div className="p-4 bg-muted/50 rounded-xl">
        <h4 className="font-medium text-foreground mb-2">أمثلة على الرسائل:</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• وصايا تربوية للأبناء</li>
          <li>• رسالة شكر وامتنان للوالدين</li>
          <li>• نصائح لأفراد العائلة</li>
          <li>• كلمات وداع وتسامح</li>
        </ul>
      </div>
    </motion.div>
  );
};

export default Step5Messages;
