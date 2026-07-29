export type WizardOption = {
  id: string;
  label: string;
  description: string;
  color?: string;
};

export type StepConfig = {
  id: number;
  label: string;
  key: string;
};

export type WizardState = {
  bodyShape: string | null;
  bodyWood: string | null;
  hasTop: boolean;
  topWood: string | null;
  neckProfile: string | null;
  neckWood: string | null;
  scale: string | null;
  fretboardWood: string | null;
  fretboardRadius: string | null;
  frets: string | null;
  pickupConfig: string | null;
  bridgeType: string | null;
  tunerType: string | null;
  hardwareColor: string | null;
  finish: string | null;
  customColor: string | null;
};

export const INITIAL_WIZARD_STATE: WizardState = {
  bodyShape: null,
  bodyWood: null,
  hasTop: false,
  topWood: null,
  neckProfile: null,
  neckWood: null,
  scale: null,
  fretboardWood: null,
  fretboardRadius: null,
  frets: null,
  pickupConfig: null,
  bridgeType: null,
  tunerType: null,
  hardwareColor: null,
  finish: null,
  customColor: null,
};
