import type { WizardState } from "../config";
import { fretboardWoods, fretboardRadii, fretCounts } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepFretboard = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Fretboard"
      description="Configure the playing surface"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Wood</h3>
      {fretboardWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.fretboardWood === wood.id}
          onClick={() => onUpdate({ fretboardWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Radius</h3>
      {fretboardRadii.map((radius) => (
        <OptionCard
          key={radius.id}
          label={radius.label}
          description={radius.description}
          selected={state.fretboardRadius === radius.id}
          onClick={() => onUpdate({ fretboardRadius: radius.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Frets</h3>
      {fretCounts.map((fret) => (
        <OptionCard
          key={fret.id}
          label={fret.label}
          description={fret.description}
          selected={state.frets === fret.id}
          onClick={() => onUpdate({ frets: fret.id })}
        />
      ))}
    </StepLayout>
  );
};
