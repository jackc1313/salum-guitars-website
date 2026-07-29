import { useState } from "react";

import { sendWizardEmail } from "../../../utils/emailjs";
import type { WizardState } from "../config";
import {
  bodyShapes,
  bodyWoods,
  topWoods,
  neckProfiles,
  neckWoods,
  scales,
  fretboardWoods,
  fretboardRadii,
  fretCounts,
  pickupConfigs,
  bridgeTypes,
  tunerTypes,
  hardwareColors,
  finishes,
} from "../config";

type StepSummaryProps = {
  state: WizardState;
  onBack: () => void;
  onReset: () => void;
};

type SendStatus = "idle" | "sending" | "success" | "error";

const findLabel = (options: { id: string; label: string }[], id: string | null): string => {
  return options.find((o) => o.id === id)?.label ?? "—";
};

const buildSummaryRows = (state: WizardState) => [
  { label: "Body Shape", value: findLabel(bodyShapes, state.bodyShape) },
  { label: "Body Wood", value: findLabel(bodyWoods, state.bodyWood) },
  { label: "Top", value: state.hasTop ? findLabel(topWoods, state.topWood) : "No top" },
  { label: "Neck Profile", value: findLabel(neckProfiles, state.neckProfile) },
  { label: "Neck Wood", value: findLabel(neckWoods, state.neckWood) },
  { label: "Scale", value: findLabel(scales, state.scale) },
  { label: "Fretboard Wood", value: findLabel(fretboardWoods, state.fretboardWood) },
  { label: "Fretboard Radius", value: findLabel(fretboardRadii, state.fretboardRadius) },
  { label: "Frets", value: findLabel(fretCounts, state.frets) },
  { label: "Pickups", value: findLabel(pickupConfigs, state.pickupConfig) },
  { label: "Bridge", value: findLabel(bridgeTypes, state.bridgeType) },
  { label: "Tuners", value: findLabel(tunerTypes, state.tunerType) },
  { label: "Hardware Color", value: findLabel(hardwareColors, state.hardwareColor) },
  {
    label: "Finish",
    value: state.finish === "custom"
      ? `Custom (${state.customColor})`
      : findLabel(finishes, state.finish),
  },
];

const formatForEmail = (rows: { label: string; value: string }[]): string => {
  return rows.map((r) => `${r.label}: ${r.value}`).join("\n");
};

export const StepSummary = ({ state, onBack, onReset }: StepSummaryProps) => {
  const [sendStatus, setSendStatus] = useState<SendStatus>("idle");
  const rows = buildSummaryRows(state);

  const handleSend = async () => {
    setSendStatus("sending");
    try {
      await sendWizardEmail({ configuration: formatForEmail(rows) });
      setSendStatus("success");
    } catch {
      setSendStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-light">Summary</h2>
        <p className="text-sm text-muted mt-1">Review your configuration</p>
      </div>

      <div className="bg-surface rounded-lg border border-surface-light overflow-hidden">
        {rows.map(({ label, value }, i) => (
          <div
            key={label}
            className={`flex justify-between px-4 py-3 ${i % 2 === 0 ? "bg-surface" : "bg-surface-light/30"}`}
          >
            <span className="text-muted text-sm">{label}</span>
            <span className="text-light text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-4">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded border border-surface-light text-muted hover:text-light hover:border-muted transition-colors"
        >
          Back
        </button>

        {sendStatus === "success" ? (
          <div className="text-center space-y-3">
            <p className="text-green-400 font-medium">Configuration sent to Salum Guitars!</p>
            <button
              onClick={onReset}
              className="px-6 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-dark transition-colors"
            >
              Build Another Guitar
            </button>
          </div>
        ) : (
          <button
            onClick={handleSend}
            disabled={sendStatus === "sending"}
            className="w-full py-3 bg-accent text-dark font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-50"
          >
            {sendStatus === "sending" ? "Sending..." : "Send to Salum Guitars"}
          </button>
        )}

        {sendStatus === "error" && (
          <p className="text-red-400 text-sm text-center">Failed to send. Please try again.</p>
        )}
      </div>
    </div>
  );
};
