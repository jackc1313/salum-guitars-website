import type { WizardState } from "../config";
import { bodyWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepBodyWood = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Body Wood"
      description="Select the tonewood for your guitar body"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {bodyWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.bodyWood === wood.id}
          onClick={() => onUpdate({ bodyWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
    </StepLayout>
  );
};
