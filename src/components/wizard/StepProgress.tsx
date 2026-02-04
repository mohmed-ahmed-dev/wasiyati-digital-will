import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

interface Step {
  number: number;
  title: string;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
}

const StepProgress = ({ steps, currentStep }: StepProgressProps) => {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* خط التقدم في الخلفية */}
        <div className="absolute top-5 right-5 left-5 h-1 bg-muted rounded-full" />
        
        {/* خط التقدم المكتمل */}
        <motion.div
          className="absolute top-5 right-5 h-1 bg-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ 
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` 
          }}
          transition={{ duration: 0.3 }}
        />

        {/* خطوات التقدم */}
        {steps.map((step) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          const isPending = step.number > currentStep;

          return (
            <div key={step.number} className="relative z-10 flex flex-col items-center">
              <motion.div
                className={`progress-step ${
                  isCompleted
                    ? "progress-step-completed"
                    : isActive
                    ? "progress-step-active"
                    : "progress-step-pending"
                }`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: step.number * 0.1 }}
              >
                {isCompleted ? (
                  <FiCheck size={20} />
                ) : (
                  <span className="text-sm">{step.number}</span>
                )}
              </motion.div>
              <span
                className={`mt-2 text-xs font-medium text-center max-w-[80px] ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepProgress;
