import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import { GwizardPage } from "./GwizardPage";

const renderWizard = () =>
  render(
    <MemoryRouter>
      <GwizardPage />
    </MemoryRouter>,
  );

describe("GwizardPage", () => {
  it("renders first step by default", () => {
    renderWizard();
    expect(screen.getByRole("heading", { name: "Body Shape" })).toBeInTheDocument();
    expect(screen.getByText("Stratocaster")).toBeInTheDocument();
  });

  it("navigates to next step after selection", async () => {
    const user = userEvent.setup();
    renderWizard();

    await user.click(screen.getByText("Stratocaster"));
    await user.click(screen.getByText("Next"));

    expect(screen.getByRole("heading", { name: "Body Wood" })).toBeInTheDocument();
  });

  it("navigates back to previous step", async () => {
    const user = userEvent.setup();
    renderWizard();

    await user.click(screen.getByText("Stratocaster"));
    await user.click(screen.getByText("Next"));
    await user.click(screen.getByText("Back"));

    expect(screen.getByRole("heading", { name: "Body Shape" })).toBeInTheDocument();
  });
});
