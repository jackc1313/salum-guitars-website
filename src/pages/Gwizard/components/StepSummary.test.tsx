import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

import type { WizardState } from "../config";
import { StepSummary } from "./StepSummary";

vi.mock("../../../utils/emailjs", () => ({
  sendWizardEmail: vi.fn().mockResolvedValue(undefined),
}));

const COMPLETE_STATE: WizardState = {
  bodyShape: "stratocaster",
  bodyWood: "alder",
  hasTop: false,
  topWood: null,
  neckProfile: "c",
  neckWood: "maple",
  scale: "25.5",
  fretboardWood: "rosewood",
  fretboardRadius: "9.5",
  frets: "22",
  pickupConfig: "hh",
  bridgeType: "fixed",
  tunerType: "locking",
  hardwareColor: "chrome",
  finish: "sunburst",
  customColor: null,
};

describe("StepSummary", () => {
  it("renders all configuration choices", () => {
    render(<StepSummary state={COMPLETE_STATE} onBack={vi.fn()} onReset={vi.fn()} />);
    expect(screen.getByText("Stratocaster")).toBeInTheDocument();
    expect(screen.getByText("Alder")).toBeInTheDocument();
    expect(screen.getByText("HH")).toBeInTheDocument();
    expect(screen.getByText("Sunburst")).toBeInTheDocument();
  });

  it("renders send button", () => {
    render(<StepSummary state={COMPLETE_STATE} onBack={vi.fn()} onReset={vi.fn()} />);
    expect(screen.getByText("Send to Salum Guitars")).toBeInTheDocument();
  });
});
