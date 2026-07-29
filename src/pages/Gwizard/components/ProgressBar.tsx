import { WIZARD_STEPS } from "../config";

type ProgressBarProps = {
  currentStep: number;
  onStepClick: (step: number) => void;
};

export const ProgressBar = ({ currentStep, onStepClick }: ProgressBarProps) => {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-2">
      {WIZARD_STEPS.map((step) => (
        <button
          key={step.id}
          onClick={() => onStepClick(step.id)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs whitespace-nowrap transition-colors ${
            step.id === currentStep
              ? "bg-accent text-dark font-semibold"
              : step.id < currentStep
                ? "bg-surface-light text-accent cursor-pointer hover:bg-accent/20"
                : "bg-surface text-muted cursor-default"
          }`}
        >
          <span>{step.id}</span>
          <span className="hidden sm:inline">{step.label}</span>
        </button>
      ))}
    </div>
  );
};
