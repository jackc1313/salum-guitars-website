import type { WizardState } from "../config";
import { bodyShapes } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepBodyShape = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Body Shape"
      description="Choose the foundation of your guitar"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
      isFirstStep
    >
      {bodyShapes.map((shape) => (
        <OptionCard
          key={shape.id}
          label={shape.label}
          description={shape.description}
          selected={state.bodyShape === shape.id}
          onClick={() => onUpdate({ bodyShape: shape.id })}
        />
      ))}
    </StepLayout>
  );
};
