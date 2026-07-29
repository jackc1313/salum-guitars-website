import type { WizardState } from "../config";
import { bridgeTypes, tunerTypes, hardwareColors } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepHardware = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Hardware"
      description="Select bridge, tuners, and hardware finish"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Bridge</h3>
      {bridgeTypes.map((bridge) => (
        <OptionCard
          key={bridge.id}
          label={bridge.label}
          description={bridge.description}
          selected={state.bridgeType === bridge.id}
          onClick={() => onUpdate({ bridgeType: bridge.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Tuners</h3>
      {tunerTypes.map((tuner) => (
        <OptionCard
          key={tuner.id}
          label={tuner.label}
          description={tuner.description}
          selected={state.tunerType === tuner.id}
          onClick={() => onUpdate({ tunerType: tuner.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Color</h3>
      {hardwareColors.map((color) => (
        <OptionCard
          key={color.id}
          label={color.label}
          description={color.description}
          selected={state.hardwareColor === color.id}
          onClick={() => onUpdate({ hardwareColor: color.id })}
          colorPreview={color.color}
        />
      ))}
    </StepLayout>
  );
};
