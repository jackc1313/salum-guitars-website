import type { WizardState } from "../config";
import { pickupConfigs } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepPickups = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Pickups"
      description="Choose your pickup configuration"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {pickupConfigs.map((config) => (
        <OptionCard
          key={config.id}
          label={config.label}
          description={config.description}
          selected={state.pickupConfig === config.id}
          onClick={() => onUpdate({ pickupConfig: config.id })}
        />
      ))}
    </StepLayout>
  );
};
