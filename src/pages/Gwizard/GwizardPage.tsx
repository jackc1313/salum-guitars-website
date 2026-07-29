import { useWizardState } from "./hooks/useWizardState";
import {
  ProgressBar,
  GuitarPreview,
  StepBodyShape,
  StepBodyWood,
  StepTop,
  StepNeck,
  StepScale,
  StepFretboard,
  StepPickups,
  StepHardware,
  StepFinish,
  StepSummary,
} from "./components";

export const GwizardPage = () => {
  const { currentStep, state, updateState, nextStep, prevStep, goToStep, reset, canProceed } =
    useWizardState();

  const stepProps = {
    state,
    onUpdate: updateState,
    onNext: nextStep,
    onBack: prevStep,
    canProceed,
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepBodyShape {...stepProps} />;
      case 2: return <StepBodyWood {...stepProps} />;
      case 3: return <StepTop {...stepProps} />;
      case 4: return <StepNeck {...stepProps} />;
      case 5: return <StepScale {...stepProps} />;
      case 6: return <StepFretboard {...stepProps} />;
      case 7: return <StepPickups {...stepProps} />;
      case 8: return <StepHardware {...stepProps} />;
      case 9: return <StepFinish {...stepProps} />;
      case 10: return <StepSummary state={state} onBack={prevStep} onReset={reset} />;
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={currentStep} onStepClick={goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>{renderStep()}</div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuitarPreview state={state} />
        </div>
      </div>
    </div>
  );
};
