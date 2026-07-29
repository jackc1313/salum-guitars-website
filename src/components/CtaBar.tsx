import { Link } from "react-router-dom";

type CtaBarProps = {
  text?: string;
};

export const CtaBar = ({ text = "Build Your Guitar" }: CtaBarProps) => {
  return (
    <div className="flex items-center gap-6 py-8 px-4">
      <div className="flex-1 h-px bg-surface-light" />
      <Link
        to="/gwizard"
        className="px-6 py-3 text-sm font-semibold rounded bg-accent text-dark hover:bg-accent-light transition-colors whitespace-nowrap"
      >
        {text}
      </Link>
      <div className="flex-1 h-px bg-surface-light" />
    </div>
  );
};
