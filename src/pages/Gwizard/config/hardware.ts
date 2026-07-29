import type { WizardOption } from "./types";

export const bridgeTypes: WizardOption[] = [
  { id: "tremolo", label: "Tremolo", description: "Vibrato arm for pitch modulation" },
  { id: "fixed", label: "Fixed (Hardtail)", description: "Maximum sustain and tuning stability" },
  { id: "tune-o-matic", label: "Tune-o-matic", description: "Classic adjustable bridge, great intonation" },
];

export const tunerTypes: WizardOption[] = [
  { id: "standard", label: "Standard", description: "Traditional open-gear tuners" },
  { id: "locking", label: "Locking", description: "Fast string changes, better tuning stability" },
];

export const hardwareColors: WizardOption[] = [
  { id: "chrome", label: "Chrome", description: "Classic bright silver", color: "#c0c0c0" },
  { id: "black", label: "Black", description: "Stealth matte black", color: "#2a2a2a" },
  { id: "gold", label: "Gold", description: "Premium gold finish", color: "#d4a843" },
];
