import type { WizardOption } from "./types";

export const fretboardRadii: WizardOption[] = [
  { id: "9.5", label: "9.5\"", description: "Rounder, comfortable for chords" },
  { id: "12", label: "12\"", description: "Flatter, great for bends and speed" },
  { id: "compound", label: "Compound (10\"-16\")", description: "Round at nut, flat at heel — best of both" },
];

export const fretCounts: WizardOption[] = [
  { id: "21", label: "21 Frets", description: "Vintage style" },
  { id: "22", label: "22 Frets", description: "Standard modern" },
  { id: "24", label: "24 Frets", description: "Extended range, two full octaves" },
];
