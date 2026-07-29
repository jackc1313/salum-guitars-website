import { useWizardState } from "./hooks/useWizardState";
import { ProgressBar } from "./components/ProgressBar";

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
          <div className="aspect-[2/3] bg-surface rounded-lg flex items-center justify-center text-muted border border-surface-light">
            [ Guitar Preview ]
          </div>
        </div>
      </div>
    </div>
  );
};
