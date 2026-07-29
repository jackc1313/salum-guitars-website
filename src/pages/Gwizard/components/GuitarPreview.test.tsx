import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { INITIAL_WIZARD_STATE } from "../config";
import { GuitarPreview } from "./GuitarPreview";

describe("GuitarPreview", () => {
  it("shows placeholder when no shape selected", () => {
    render(<GuitarPreview state={INITIAL_WIZARD_STATE} />);
    expect(screen.getByText(/select a body shape/i)).toBeInTheDocument();
  });

  it("renders SVG when shape is selected", () => {
    const state = { ...INITIAL_WIZARD_STATE, bodyShape: "stratocaster" };
    const { container } = render(<GuitarPreview state={state} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
