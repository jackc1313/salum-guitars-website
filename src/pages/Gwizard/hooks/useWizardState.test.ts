import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { useWizardState } from "./useWizardState";

describe("useWizardState", () => {
  it("starts at step 1 with initial state", () => {
    const { result } = renderHook(() => useWizardState());
    expect(result.current.currentStep).toBe(1);
    expect(result.current.state.bodyShape).toBeNull();
  });

  it("navigates to next and previous steps", () => {
    const { result } = renderHook(() => useWizardState());

    act(() => result.current.updateState({ bodyShape: "stratocaster" }));
    act(() => result.current.nextStep());
    expect(result.current.currentStep).toBe(2);

    act(() => result.current.prevStep());
    expect(result.current.currentStep).toBe(1);
  });

  it("does not go below step 1", () => {
    const { result } = renderHook(() => useWizardState());
    act(() => result.current.prevStep());
    expect(result.current.currentStep).toBe(1);
  });

  it("does not go above step 10", () => {
    const { result } = renderHook(() => useWizardState());
    for (let i = 0; i < 12; i++) {
      act(() => result.current.nextStep());
    }
    expect(result.current.currentStep).toBe(10);
  });

  it("updates state fields", () => {
    const { result } = renderHook(() => useWizardState());
    act(() => result.current.updateState({ bodyShape: "telecaster", bodyWood: "alder" }));
    expect(result.current.state.bodyShape).toBe("telecaster");
    expect(result.current.state.bodyWood).toBe("alder");
  });

  it("resets to initial state", () => {
    const { result } = renderHook(() => useWizardState());
    act(() => result.current.updateState({ bodyShape: "telecaster" }));
    act(() => result.current.nextStep());
    act(() => result.current.reset());
    expect(result.current.currentStep).toBe(1);
    expect(result.current.state.bodyShape).toBeNull();
  });

  it("canProceed is false when required field is missing", () => {
    const { result } = renderHook(() => useWizardState());
    expect(result.current.canProceed).toBe(false);
  });

  it("canProceed is true when required field is set", () => {
    const { result } = renderHook(() => useWizardState());
    act(() => result.current.updateState({ bodyShape: "stratocaster" }));
    expect(result.current.canProceed).toBe(true);
  });
});
