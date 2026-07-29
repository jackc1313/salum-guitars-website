import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import { HomePage } from "./HomePage";

describe("HomePage", () => {
  it("renders hero, bio, and contacts sections", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.getByText("Salum Guitars")).toBeInTheDocument();
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByText("@salumguitars")).toBeInTheDocument();
  });

  it("renders two CTA bars", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    const ctaButtons = screen.getAllByText("Build Your Guitar");
    expect(ctaButtons).toHaveLength(2);
  });
});
