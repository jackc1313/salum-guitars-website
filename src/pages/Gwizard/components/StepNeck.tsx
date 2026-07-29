import type { WizardState } from "../config";
import { neckProfiles, neckWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepNeck = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Neck"
      description="Choose the neck profile and wood"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Profile</h3>
      {neckProfiles.map((profile) => (
        <OptionCard
          key={profile.id}
          label={profile.label}
          description={profile.description}
          selected={state.neckProfile === profile.id}
          onClick={() => onUpdate({ neckProfile: profile.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Wood</h3>
      {neckWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.neckWood === wood.id}
          onClick={() => onUpdate({ neckWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
    </StepLayout>
  );
};
