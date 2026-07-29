import { describe, it, expect } from "vitest";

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
  WIZARD_STEPS,
} from "./index";

const allConfigs = [
  { name: "bodyShapes", data: bodyShapes },
  { name: "bodyWoods", data: bodyWoods },
  { name: "topWoods", data: topWoods },
  { name: "neckProfiles", data: neckProfiles },
  { name: "neckWoods", data: neckWoods },
  { name: "scales", data: scales },
  { name: "fretboardWoods", data: fretboardWoods },
  { name: "fretboardRadii", data: fretboardRadii },
  { name: "fretCounts", data: fretCounts },
  { name: "pickupConfigs", data: pickupConfigs },
  { name: "bridgeTypes", data: bridgeTypes },
  { name: "tunerTypes", data: tunerTypes },
  { name: "hardwareColors", data: hardwareColors },
  { name: "finishes", data: finishes },
];

describe("Wizard config data", () => {
  it.each(allConfigs)("$name has no duplicate IDs", ({ data }) => {
    const ids = data.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(allConfigs)("$name has non-empty labels", ({ data }) => {
    data.forEach((item) => {
      expect(item.label.length).toBeGreaterThan(0);
    });
  });

  it("WIZARD_STEPS has 10 steps", () => {
    expect(WIZARD_STEPS).toHaveLength(10);
  });
});
