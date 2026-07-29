import type { WizardState } from "../config";
import { topWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepTop = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Top"
      description="Add a figured wood top for visual impact and tonal character"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <div className="flex gap-3">
        <button
          onClick={() => onUpdate({ hasTop: false, topWood: null })}
          className={`flex-1 py-3 rounded font-medium transition-colors ${
            !state.hasTop
              ? "bg-accent text-dark"
              : "bg-surface border border-surface-light text-muted hover:border-muted"
          }`}
        >
          No Top
        </button>
        <button
          onClick={() => onUpdate({ hasTop: true })}
          className={`flex-1 py-3 rounded font-medium transition-colors ${
            state.hasTop
              ? "bg-accent text-dark"
              : "bg-surface border border-surface-light text-muted hover:border-muted"
          }`}
        >
          Add Top
        </button>
      </div>
      {state.hasTop && (
        <div className="space-y-3 mt-4">
          {topWoods.map((wood) => (
            <OptionCard
              key={wood.id}
              label={wood.label}
              description={wood.description}
              selected={state.topWood === wood.id}
              onClick={() => onUpdate({ topWood: wood.id })}
              colorPreview={wood.color}
            />
          ))}
        </div>
      )}
    </StepLayout>
  );
};
