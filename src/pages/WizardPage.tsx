import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import StepProgress from "@/components/wizard/StepProgress";
import Step1UserInfo from "@/components/wizard/Step1UserInfo";
import Step2Heirs from "@/components/wizard/Step2Heirs";
import Step3Debts from "@/components/wizard/Step3Debts";
import Step4Charities from "@/components/wizard/Step4Charities";
import Step5Messages from "@/components/wizard/Step5Messages";
import Step6Preview from "@/components/wizard/Step6Preview";
import { WasiyyaData, initialWasiyyaData } from "@/types/wasiyya";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import { toast } from "sonner";

const WizardPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [wasiyyaData, setWasiyyaData] = useState<WasiyyaData>(initialWasiyyaData);

  const steps = [
    { number: 1, title: "البيانات" },
    { number: 2, title: "الورثة" },
    { number: 3, title: "الديون" },
    { number: 4, title: "الصدقات" },
    { number: 5, title: "الرسائل" },
    { number: 6, title: "المعاينة" },
  ];

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!wasiyyaData.userInfo.fullName || !wasiyyaData.userInfo.birthDate) {
          toast.error("الرجاء إدخال الاسم وتاريخ الميلاد");
          return false;
        }
        return true;
      case 2:
        // الورثة اختياريون
        return true;
      case 3:
        // الديون اختيارية
        return true;
      case 4:
        // الصدقات اختيارية
        return true;
      case 5:
        // الرسائل اختيارية
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 6) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFinish = () => {
    // حفظ الوصية في localStorage مؤقتاً
    const savedWasiyya = {
      ...wasiyyaData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const existingWasiyyas = JSON.parse(localStorage.getItem("wasiyyas") || "[]");
    existingWasiyyas.push(savedWasiyya);
    localStorage.setItem("wasiyyas", JSON.stringify(existingWasiyyas));
    
    toast.success("تم حفظ وصيتك بنجاح!");
    navigate("/dashboard");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1UserInfo
            data={wasiyyaData.userInfo}
            onChange={(userInfo) => setWasiyyaData({ ...wasiyyaData, userInfo })}
          />
        );
      case 2:
        return (
          <Step2Heirs
            data={wasiyyaData.heirs}
            onChange={(heirs) => setWasiyyaData({ ...wasiyyaData, heirs })}
          />
        );
      case 3:
        return (
          <Step3Debts
            data={wasiyyaData.debts}
            onChange={(debts) => setWasiyyaData({ ...wasiyyaData, debts })}
          />
        );
      case 4:
        return (
          <Step4Charities
            data={wasiyyaData.charities}
            onChange={(charities) => setWasiyyaData({ ...wasiyyaData, charities })}
          />
        );
      case 5:
        return (
          <Step5Messages
            data={wasiyyaData.messages}
            onChange={(messages) => setWasiyyaData({ ...wasiyyaData, messages })}
          />
        );
      case 6:
        return <Step6Preview data={wasiyyaData} />;
      default:
        return null;
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-80px)] bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* شريط التقدم */}
          <div className="max-w-4xl mx-auto mb-8">
            <StepProgress steps={steps} currentStep={currentStep} />
          </div>

          {/* محتوى الخطوة */}
          <div className="max-w-2xl mx-auto">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-card rounded-2xl shadow-md border border-border p-6 md:p-8"
            >
              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
            </motion.div>

            {/* أزرار التنقل */}
            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="btn-outline"
              >
                <FiArrowRight className="ml-2" />
                السابق
              </Button>

              {currentStep === 6 ? (
                <Button onClick={handleFinish} className="btn-primary">
                  <FiCheck className="ml-2" />
                  حفظ الوصية
                </Button>
              ) : (
                <Button onClick={handleNext} className="btn-primary">
                  التالي
                  <FiArrowLeft className="mr-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WizardPage;
