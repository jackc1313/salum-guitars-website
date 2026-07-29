import type { WizardOption } from "./types";

export const bodyWoods: WizardOption[] = [
  { id: "alder", label: "Alder", description: "Balanced tone, versatile", color: "#c4956a" },
  { id: "ash", label: "Ash", description: "Bright, snappy attack", color: "#d4b896" },
  { id: "mahogany", label: "Mahogany", description: "Warm, rich midrange", color: "#8b4513" },
  { id: "basswood", label: "Basswood", description: "Neutral, even response", color: "#deb887" },
];

export const topWoods: WizardOption[] = [
  { id: "maple", label: "Maple", description: "Bright, adds snap and clarity", color: "#f5deb3" },
  { id: "flame-maple", label: "Flame Maple", description: "Figured grain, stunning visual", color: "#daa520" },
  { id: "quilted-maple", label: "Quilted Maple", description: "3D quilted pattern, eye-catching", color: "#cd853f" },
  { id: "walnut", label: "Walnut", description: "Warm tone, dark elegant grain", color: "#5c4033" },
];

export const neckWoods: WizardOption[] = [
  { id: "maple", label: "Maple", description: "Bright, snappy feel", color: "#f5deb3" },
  { id: "roasted-maple", label: "Roasted Maple", description: "Stability and warmth, darker look", color: "#a0522d" },
];

export const fretboardWoods: WizardOption[] = [
  { id: "rosewood", label: "Rosewood", description: "Warm, smooth feel", color: "#65000b" },
  { id: "ebony", label: "Ebony", description: "Fast, tight response", color: "#1c1c1c" },
  { id: "maple", label: "Maple", description: "Bright, snappy articulation", color: "#f5deb3" },
];
