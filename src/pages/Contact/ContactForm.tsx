import { useState, type FormEvent } from "react";

import { sendContactEmail } from "../../utils/emailjs";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "sending" | "success" | "error";

const INITIAL_FORM: FormState = { name: "", email: "", subject: "", message: "" };

export const ContactForm = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendContactEmail(form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass =
    "w-full px-4 py-3 bg-surface border border-surface-light rounded text-light placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Name"
        required
        value={form.name}
        onChange={(e) => updateField("name", e.target.value)}
        className={inputClass}
      />
      <input
        type="email"
        placeholder="Email"
        required
        value={form.email}
        onChange={(e) => updateField("email", e.target.value)}
        className={inputClass}
      />
      <input
        type="text"
        placeholder="Subject"
        required
        value={form.subject}
        onChange={(e) => updateField("subject", e.target.value)}
        className={inputClass}
      />
      <textarea
        placeholder="Message"
        required
        rows={5}
        value={form.message}
        onChange={(e) => updateField("message", e.target.value)}
        className={`${inputClass} resize-none`}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-3 bg-accent text-dark font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "success" && (
        <p className="text-green-400 text-sm text-center">Message sent successfully!</p>
      )}
      {status === "error" && (
        <p className="text-red-400 text-sm text-center">Failed to send. Please try again.</p>
      )}
    </form>
  );
};
