import type { WizardOption } from "./types";

export const finishes: WizardOption[] = [
  { id: "sunburst", label: "Sunburst", description: "Classic gradient from center to dark edges", color: "sunburst" },
  { id: "natural", label: "Natural", description: "Transparent — shows the wood grain", color: "natural" },
  { id: "black", label: "Solid Black", description: "Deep gloss black", color: "#1a1a1a" },
  { id: "white", label: "Solid White", description: "Clean arctic white", color: "#f0f0f0" },
  { id: "custom", label: "Custom Color", description: "Pick any color you want", color: "custom" },
];
