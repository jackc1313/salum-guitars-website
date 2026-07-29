import type { WizardState } from "../config";
import { scales } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepScale = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Scale Length"
      description="Defines string tension and tonal character"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {scales.map((scale) => (
        <OptionCard
          key={scale.id}
          label={scale.label}
          description={scale.description}
          selected={state.scale === scale.id}
          onClick={() => onUpdate({ scale: scale.id })}
        />
      ))}
    </StepLayout>
  );
};
