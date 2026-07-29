import type { WizardState } from "../config";
import { finishes } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepFinish = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Finish"
      description="Choose the final look of your guitar"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {finishes.map((finish) => (
        <OptionCard
          key={finish.id}
          label={finish.label}
          description={finish.description}
          selected={state.finish === finish.id}
          onClick={() =>
            onUpdate({
              finish: finish.id,
              customColor: finish.id === "custom" ? state.customColor : null,
            })
          }
          colorPreview={
            finish.color !== "sunburst" && finish.color !== "natural" && finish.color !== "custom"
              ? finish.color
              : undefined
          }
        />
      ))}
      {state.finish === "custom" && (
        <div className="flex items-center gap-4 mt-4 p-4 bg-surface rounded-lg border border-surface-light">
          <label className="text-sm text-muted">Pick a color:</label>
          <input
            type="color"
            value={state.customColor ?? "#c8915c"}
            onChange={(e) => onUpdate({ customColor: e.target.value })}
            className="w-10 h-10 rounded cursor-pointer bg-transparent border-none"
          />
          {state.customColor && (
            <div
              className="w-8 h-8 rounded-full border border-surface-light"
              style={{ backgroundColor: state.customColor }}
            />
          )}
        </div>
      )}
    </StepLayout>
  );
};
