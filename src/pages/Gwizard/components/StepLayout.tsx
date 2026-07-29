type StepLayoutProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
  isFirstStep?: boolean;
};

export const StepLayout = ({
  title,
  description,
  children,
  onNext,
  onBack,
  canProceed,
  isFirstStep = false,
}: StepLayoutProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-light">{title}</h2>
        {description && <p className="text-sm text-muted mt-1">{description}</p>}
      </div>
      <div className="space-y-3">{children}</div>
      <div className="flex gap-3 pt-4">
        {!isFirstStep && (
          <button
            onClick={onBack}
            className="px-6 py-2 rounded border border-surface-light text-muted hover:text-light hover:border-muted transition-colors"
          >
            Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-6 py-2 rounded bg-accent text-dark font-semibold hover:bg-accent-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};
