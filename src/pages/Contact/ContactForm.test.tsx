import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";

import { ContactForm } from "./ContactForm";

vi.mock("../../utils/emailjs", () => ({
  sendContactEmail: vi.fn().mockResolvedValue(undefined),
}));

describe("ContactForm", () => {
  it("renders all form fields", () => {
    render(<ContactForm />);
    expect(screen.getByPlaceholderText("Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Subject")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Message")).toBeInTheDocument();
    expect(screen.getByText("Send Message")).toBeInTheDocument();
  });

  it("shows success message after submission", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByPlaceholderText("Name"), "John");
    await user.type(screen.getByPlaceholderText("Email"), "john@test.com");
    await user.type(screen.getByPlaceholderText("Subject"), "Test");
    await user.type(screen.getByPlaceholderText("Message"), "Hello");
    await user.click(screen.getByText("Send Message"));

    expect(await screen.findByText("Message sent successfully!")).toBeInTheDocument();
  });
});
