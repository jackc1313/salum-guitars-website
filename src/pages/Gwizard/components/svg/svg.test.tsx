import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { StratocasterSVG, TelecasterSVG, LesPaulSVG, CustomSalumSVG } from "./index";
import type { GuitarSVGProps } from "./types";

const defaultProps: GuitarSVGProps = {
  bodyFill: "#c4956a",
  neckFill: "#f5deb3",
  fretboardFill: "#65000b",
  pickupConfig: "hh",
  hardwareColor: "#c0c0c0",
};

const components = [
  { name: "StratocasterSVG", Component: StratocasterSVG },
  { name: "TelecasterSVG", Component: TelecasterSVG },
  { name: "LesPaulSVG", Component: LesPaulSVG },
  { name: "CustomSalumSVG", Component: CustomSalumSVG },
];

describe("Guitar SVG components", () => {
  it.each(components)("$name renders without crashing", ({ Component }) => {
    const { container } = render(<Component {...defaultProps} />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
