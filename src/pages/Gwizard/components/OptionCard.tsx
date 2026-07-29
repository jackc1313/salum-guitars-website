type OptionCardProps = {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  colorPreview?: string;
};

export const OptionCard = ({ label, description, selected, onClick, colorPreview }: OptionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg border transition-all ${
        selected
          ? "border-accent bg-accent/10 ring-1 ring-accent"
          : "border-surface-light bg-surface hover:border-muted"
      }`}
    >
      <div className="flex items-center gap-3">
        {colorPreview && (
          <div
            className="w-8 h-8 rounded-full border border-surface-light shrink-0"
            style={{ backgroundColor: colorPreview }}
          />
        )}
        <div>
          <p className={`font-medium ${selected ? "text-accent" : "text-light"}`}>{label}</p>
          {description && <p className="text-sm text-muted mt-0.5">{description}</p>}
        </div>
      </div>
    </button>
  );
};
