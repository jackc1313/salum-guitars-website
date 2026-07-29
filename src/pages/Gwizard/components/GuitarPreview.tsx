import type { WizardState } from "../config";
import { bodyWoods, topWoods, neckWoods, fretboardWoods, hardwareColors, finishes } from "../config";
import { useParallax } from "../hooks/useParallax";
import { StratocasterSVG, TelecasterSVG, LesPaulSVG, CustomSalumSVG } from "./svg";
import type { GuitarSVGProps } from "./svg";

const SHAPE_COMPONENTS: Record<string, React.FC<GuitarSVGProps>> = {
  stratocaster: StratocasterSVG,
  telecaster: TelecasterSVG,
  "les-paul": LesPaulSVG,
  "custom-salum": CustomSalumSVG,
};

const findColor = (options: { id: string; color?: string }[], id: string | null): string => {
  return options.find((o) => o.id === id)?.color ?? "#888";
};

const resolveFinishFill = (state: WizardState): { finishFill?: string; finishType?: string } => {
  if (!state.finish) return {};
  const finish = finishes.find((f) => f.id === state.finish);
  if (!finish) return {};
  if (state.finish === "natural") return { finishType: "natural" };
  if (state.finish === "sunburst") return { finishType: "sunburst" };
  if (state.finish === "custom") return { finishFill: state.customColor ?? "#888", finishType: "solid" };
  return { finishFill: finish.color, finishType: "solid" };
};

const mapStateToProps = (state: WizardState): GuitarSVGProps => {
  const { finishFill, finishType } = resolveFinishFill(state);
  return {
    bodyFill: findColor(bodyWoods, state.bodyWood),
    topFill: state.hasTop ? findColor(topWoods, state.topWood) : undefined,
    neckFill: findColor(neckWoods, state.neckWood),
    fretboardFill: findColor(fretboardWoods, state.fretboardWood),
    pickupConfig: state.pickupConfig as GuitarSVGProps["pickupConfig"],
    hardwareColor: findColor(hardwareColors, state.hardwareColor),
    finishFill,
    finishType,
  };
};

type GuitarPreviewProps = {
  state: WizardState;
};

export const GuitarPreview = ({ state }: GuitarPreviewProps) => {
  const { style, handlers } = useParallax(6);
  const ShapeComponent = state.bodyShape ? SHAPE_COMPONENTS[state.bodyShape] : null;
  const svgProps = mapStateToProps(state);

  return (
    <div
      className="aspect-[2/3] bg-surface rounded-lg border border-surface-light flex items-center justify-center p-6"
      style={style}
      {...handlers}
    >
      {ShapeComponent ? (
        <ShapeComponent {...svgProps} />
      ) : (
        <p className="text-muted text-sm text-center">Select a body shape to see the preview</p>
      )}
    </div>
  );
};
