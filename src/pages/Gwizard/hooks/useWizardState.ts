import { useState, useMemo } from "react";

import type { WizardState } from "../config";
import { INITIAL_WIZARD_STATE } from "../config";

const TOTAL_STEPS = 10;

const checkCanProceed = (step: number, state: WizardState): boolean => {
  switch (step) {
    case 1: return state.bodyShape !== null;
    case 2: return state.bodyWood !== null;
    case 3: return !state.hasTop || state.topWood !== null;
    case 4: return state.neckProfile !== null && state.neckWood !== null;
    case 5: return state.scale !== null;
    case 6: return state.fretboardWood !== null && state.fretboardRadius !== null && state.frets !== null;
    case 7: return state.pickupConfig !== null;
    case 8: return state.bridgeType !== null && state.tunerType !== null && state.hardwareColor !== null;
    case 9: return state.finish !== null && (state.finish !== "custom" || state.customColor !== null);
    case 10: return true;
    default: return false;
  }
};

export const useWizardState = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [state, setState] = useState<WizardState>(INITIAL_WIZARD_STATE);

  const updateState = (updates: Partial<WizardState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));
  const goToStep = (step: number) => setCurrentStep(Math.max(1, Math.min(step, TOTAL_STEPS)));

  const reset = () => {
    setState(INITIAL_WIZARD_STATE);
    setCurrentStep(1);
  };

  const canProceed = useMemo(() => checkCanProceed(currentStep, state), [currentStep, state]);

  return { currentStep, state, updateState, nextStep, prevStep, goToStep, reset, canProceed };
};
