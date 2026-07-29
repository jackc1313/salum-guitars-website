import { useWizardState } from "./hooks/useWizardState";
import { ProgressBar } from "./components/ProgressBar";
import { GuitarPreview } from "./components/GuitarPreview";

export const GwizardPage = () => {
  const wizard = useWizardState();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={wizard.currentStep} onStepClick={wizard.goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <p className="text-muted">Step {wizard.currentStep} — content coming soon</p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuitarPreview state={wizard.state} />
        </div>
      </div>
    </div>
  );
};
