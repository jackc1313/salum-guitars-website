# Salum Guitars Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the Salum Guitars website — a React SPA with Home, Contact, and Gwizard (guitar configurator with 2.5D preview).

**Architecture:** SPA with React Router (3 routes). Wizard state managed via useState hook. 2.5D preview built with layered SVG components. EmailJS for mail (contact form + wizard send). Static deploy.

**Tech Stack:** React 19, Vite, TypeScript, Tailwind CSS v4, React Router, react-icons, @emailjs/browser, Vitest, React Testing Library

## Global Constraints

- TypeScript strict mode, all functions typed
- Named exports only, no `export default`
- One component per file
- Barrel files (`index.ts`) for each directory
- Import order: native > third-party > project (blank line separators)
- Dark theme only, no light mode toggle
- No external libraries beyond those listed in Tech Stack
- Project root: `/Users/jacopocariato/Documents/codes/salum-guitars`

## Parallel Execution Map

```
Task 1 (scaffolding)
  └─> Task 2 (layout)
        ├─> Task 3 (home)         ── parallel ──┐
        ├─> Task 4 (contact)      ── parallel ──┤
        ├─> Task 5 (wizard config) ── parallel ──┤
        └─> Task 7 (SVG assets)   ── parallel ──┘
              │         │
              │    Task 6 (wizard state + layout) ← depends on 5
              │         │
              └────> Task 8 (preview) ← depends on 5, 6, 7
                        │
                   Task 9 (wizard steps) ← depends on 5, 6
                        │
                   Task 10 (summary + send) ← depends on 8, 9
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/vite-env.d.ts`
- Create: `src/test-setup.ts`

**Interfaces:**
- Produces: Working Vite dev server with Tailwind dark theme, React Router shell, Vitest configured

- [ ] **Step 1: Scaffold Vite project**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
npm create vite@latest . -- --template react-ts
```

Accept overwrite prompts (the docs/ folder is preserved).

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
npm install react-router-dom react-icons @emailjs/browser
npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 3: Configure Vite with Tailwind and Vitest**

File: `vite.config.ts`

```typescript
/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test-setup.ts",
    css: false,
  },
});
```

- [ ] **Step 4: Create test setup file**

File: `src/test-setup.ts`

```typescript
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 5: Configure Tailwind dark theme**

File: `src/index.css`

```css
@import "tailwindcss";

@theme {
  --color-dark: #0a0a0a;
  --color-surface: #141414;
  --color-surface-light: #1e1e1e;
  --color-accent: #c8915c;
  --color-accent-light: #d4a06a;
  --color-muted: #a3a3a3;
  --color-light: #f5f5f5;

  --font-sans: "Inter", "system-ui", sans-serif;
  --font-mono: "JetBrains Mono", "Fira Code", monospace;
}
```

- [ ] **Step 6: Create App shell with Router**

File: `src/App.tsx`

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

export const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-light">
        <Routes>
          <Route path="/" element={<p>Home</p>} />
          <Route path="/contact" element={<p>Contact</p>} />
          <Route path="/gwizard" element={<p>Gwizard</p>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};
```

File: `src/main.tsx`

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

- [ ] **Step 7: Write smoke test**

File: `src/App.test.tsx`

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

import { App } from "./App";

describe("App", () => {
  it("renders home route by default", () => {
    render(<App />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});
```

- [ ] **Step 8: Run test to verify it passes**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
npx vitest run
```

Expected: 1 test passing.

- [ ] **Step 9: Verify dev server starts**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
npx vite --open &
# verify page loads with dark background, then kill the process
```

- [ ] **Step 10: Initialize git and commit**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
git init
echo "node_modules\ndist\n.env\n*.local" > .gitignore
git add -A
git commit -m "feat: scaffold Vite project with Tailwind dark theme and Router"
```

---

### Task 2: Shared Layout Components

**Files:**
- Create: `src/components/Navbar.tsx`
- Create: `src/components/Footer.tsx`
- Create: `src/components/CtaBar.tsx`
- Create: `src/components/index.ts`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: React Router `<Link>` for navigation
- Produces: `Navbar`, `Footer`, `CtaBar` components exported from `src/components/index.ts`

- [ ] **Step 1: Create Navbar**

File: `src/components/Navbar.tsx`

```tsx
import { Link, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/contact", label: "Contact Me" },
];

export const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-dark/90 backdrop-blur-sm border-b border-surface-light">
      <Link to="/" className="text-xl font-bold text-accent font-mono tracking-wider">
        Salum Guitars
      </Link>
      <div className="flex items-center gap-6">
        {NAV_LINKS.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`text-sm transition-colors ${
              pathname === to ? "text-accent" : "text-muted hover:text-light"
            }`}
          >
            {label}
          </Link>
        ))}
        <Link
          to="/gwizard"
          className={`px-4 py-2 text-sm font-semibold rounded transition-colors ${
            pathname === "/gwizard"
              ? "bg-accent text-dark"
              : "bg-accent/20 text-accent hover:bg-accent hover:text-dark"
          }`}
        >
          Gwizard
        </Link>
      </div>
    </nav>
  );
};
```

- [ ] **Step 2: Create Footer**

File: `src/components/Footer.tsx`

```tsx
export const Footer = () => {
  return (
    <footer className="py-6 text-center text-sm text-muted border-t border-surface-light">
      Salum Guitars &middot; {new Date().getFullYear()}
    </footer>
  );
};
```

- [ ] **Step 3: Create CtaBar**

File: `src/components/CtaBar.tsx`

```tsx
import { Link } from "react-router-dom";

type CtaBarProps = {
  text?: string;
};

export const CtaBar = ({ text = "Build Your Guitar" }: CtaBarProps) => {
  return (
    <div className="flex items-center gap-6 py-8 px-4">
      <div className="flex-1 h-px bg-surface-light" />
      <Link
        to="/gwizard"
        className="px-6 py-3 text-sm font-semibold rounded bg-accent text-dark hover:bg-accent-light transition-colors whitespace-nowrap"
      >
        {text}
      </Link>
      <div className="flex-1 h-px bg-surface-light" />
    </div>
  );
};
```

- [ ] **Step 4: Create barrel export**

File: `src/components/index.ts`

```typescript
export { Navbar } from "./Navbar";
export { Footer } from "./Footer";
export { CtaBar } from "./CtaBar";
```

- [ ] **Step 5: Wire layout into App**

File: `src/App.tsx`

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Navbar, Footer } from "./components";

export const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-light flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<p className="p-8">Home</p>} />
            <Route path="/contact" element={<p className="p-8">Contact</p>} />
            <Route path="/gwizard" element={<p className="p-8">Gwizard</p>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
```

- [ ] **Step 6: Write rendering test**

File: `src/components/Navbar.test.tsx`

```tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("renders brand name and navigation links", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    );
    expect(screen.getByText("Salum Guitars")).toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Contact Me")).toBeInTheDocument();
    expect(screen.getByText("Gwizard")).toBeInTheDocument();
  });
});
```

- [ ] **Step 7: Run tests**

```bash
cd /Users/jacopocariato/Documents/codes/salum-guitars
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 8: Commit**

```bash
git add src/components/ src/App.tsx
git commit -m "feat: add Navbar, Footer, CtaBar layout components"
```

---

### Task 3: Home Page

**Files:**
- Create: `src/pages/Home/HeroSection.tsx`
- Create: `src/pages/Home/BioSection.tsx`
- Create: `src/pages/Home/MiniContacts.tsx`
- Create: `src/pages/Home/HomePage.tsx`
- Create: `src/pages/Home/index.ts`
- Modify: `src/App.tsx` — import `HomePage` for `/` route

**Interfaces:**
- Consumes: `CtaBar` from `src/components`
- Produces: `HomePage` component exported from `src/pages/Home/index.ts`

- [ ] **Step 1: Create HeroSection**

File: `src/pages/Home/HeroSection.tsx`

```tsx
export const HeroSection = () => {
  return (
    <section className="flex flex-col items-center justify-center py-24 px-8 text-center">
      <h1 className="text-5xl md:text-7xl font-bold font-mono tracking-wider text-accent mb-4">
        Salum Guitars
      </h1>
      <p className="text-lg text-muted max-w-xl mb-8">
        Handcrafted electric guitars, built with passion and precision.
      </p>
      <div className="w-full max-w-3xl h-64 bg-surface rounded-lg flex items-center justify-center text-muted">
        [ Hero Image Placeholder ]
      </div>
    </section>
  );
};
```

- [ ] **Step 2: Create BioSection**

File: `src/pages/Home/BioSection.tsx`

```tsx
export const BioSection = () => {
  return (
    <section className="py-16 px-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold font-mono text-accent mb-6">About</h2>
      <p className="text-muted leading-relaxed mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="aspect-square bg-surface rounded-lg flex items-center justify-center text-muted"
          >
            [ Image {i} ]
          </div>
        ))}
      </div>
    </section>
  );
};
```

- [ ] **Step 3: Create MiniContacts**

File: `src/pages/Home/MiniContacts.tsx`

```tsx
import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";

const CONTACTS = [
  { icon: FiPhone, label: "+39 123 456 7890", href: "tel:+391234567890" },
  { icon: FiMail, label: "info@salumguitars.com", href: "mailto:info@salumguitars.com" },
  { icon: FiInstagram, label: "@salumguitars", href: "https://instagram.com/salumguitars" },
];

export const MiniContacts = () => {
  return (
    <section className="py-12 px-8">
      <div className="flex flex-wrap justify-center gap-8">
        {CONTACTS.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted hover:text-accent transition-colors"
          >
            <Icon className="text-lg" />
            <span className="text-sm">{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
};
```

- [ ] **Step 4: Compose HomePage**

File: `src/pages/Home/HomePage.tsx`

```tsx
import { CtaBar } from "../../components";
import { HeroSection } from "./HeroSection";
import { BioSection } from "./BioSection";
import { MiniContacts } from "./MiniContacts";

export const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <CtaBar />
      <BioSection />
      <CtaBar />
      <MiniContacts />
    </div>
  );
};
```

File: `src/pages/Home/index.ts`

```typescript
export { HomePage } from "./HomePage";
```

- [ ] **Step 5: Wire into App**

Modify `src/App.tsx` — replace the placeholder `/` route:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Navbar, Footer } from "./components";
import { HomePage } from "./pages/Home";

export const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-light flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<p className="p-8">Contact</p>} />
            <Route path="/gwizard" element={<p className="p-8">Gwizard</p>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
```

- [ ] **Step 6: Write test**

File: `src/pages/Home/HomePage.test.tsx`

```tsx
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
```

- [ ] **Step 7: Run tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 8: Commit**

```bash
git add src/pages/Home/ src/App.tsx
git commit -m "feat: add Home page with hero, bio, CTA bars, and mini contacts"
```

---

### Task 4: Contact Page + EmailJS

**Files:**
- Create: `src/utils/emailjs.ts`
- Create: `src/pages/Contact/ContactInfo.tsx`
- Create: `src/pages/Contact/ContactForm.tsx`
- Create: `src/pages/Contact/ContactPage.tsx`
- Create: `src/pages/Contact/index.ts`
- Modify: `src/App.tsx` — import `ContactPage` for `/contact` route

**Interfaces:**
- Consumes: `@emailjs/browser` for mail sending
- Produces: `ContactPage` exported from `src/pages/Contact/index.ts`, `sendEmail` from `src/utils/emailjs.ts`

- [ ] **Step 1: Create EmailJS utility**

File: `src/utils/emailjs.ts`

```typescript
import emailjs from "@emailjs/browser";

// Replace these with your actual EmailJS credentials
// Sign up at https://www.emailjs.com/ (free tier: 200 emails/month)
const SERVICE_ID = "YOUR_SERVICE_ID";
const CONTACT_TEMPLATE_ID = "YOUR_CONTACT_TEMPLATE_ID";
const WIZARD_TEMPLATE_ID = "YOUR_WIZARD_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type WizardFormData = {
  configuration: string;
};

export const sendContactEmail = async (data: ContactFormData): Promise<void> => {
  await emailjs.send(SERVICE_ID, CONTACT_TEMPLATE_ID, {
    from_name: data.name,
    from_email: data.email,
    subject: data.subject,
    message: data.message,
  }, PUBLIC_KEY);
};

export const sendWizardEmail = async (data: WizardFormData): Promise<void> => {
  await emailjs.send(SERVICE_ID, WIZARD_TEMPLATE_ID, {
    configuration: data.configuration,
  }, PUBLIC_KEY);
};
```

File: `src/utils/index.ts`

```typescript
export { sendContactEmail, sendWizardEmail } from "./emailjs";
```

- [ ] **Step 2: Create ContactInfo**

File: `src/pages/Contact/ContactInfo.tsx`

```tsx
import { FiPhone, FiMail, FiInstagram } from "react-icons/fi";

const CONTACTS = [
  { icon: FiPhone, label: "+39 123 456 7890", href: "tel:+391234567890" },
  { icon: FiMail, label: "info@salumguitars.com", href: "mailto:info@salumguitars.com" },
  { icon: FiInstagram, label: "@salumguitars", href: "https://instagram.com/salumguitars" },
];

export const ContactInfo = () => {
  return (
    <div className="space-y-4">
      {CONTACTS.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
        >
          <Icon className="text-xl text-accent" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
};
```

- [ ] **Step 3: Create ContactForm**

File: `src/pages/Contact/ContactForm.tsx`

```tsx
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
```

- [ ] **Step 4: Compose ContactPage**

File: `src/pages/Contact/ContactPage.tsx`

```tsx
import { ContactInfo } from "./ContactInfo";
import { ContactForm } from "./ContactForm";

export const ContactPage = () => {
  return (
    <div className="max-w-2xl mx-auto px-8 py-16">
      <h1 className="text-3xl font-bold font-mono text-accent mb-8">Contact Me</h1>
      <div className="space-y-12">
        <ContactInfo />
        <div>
          <h2 className="text-xl font-semibold text-light mb-4">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};
```

File: `src/pages/Contact/index.ts`

```typescript
export { ContactPage } from "./ContactPage";
```

- [ ] **Step 5: Wire into App**

Modify `src/App.tsx` — add ContactPage import and route:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Navbar, Footer } from "./components";
import { HomePage } from "./pages/Home";
import { ContactPage } from "./pages/Contact";

export const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-light flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gwizard" element={<p className="p-8">Gwizard</p>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
```

- [ ] **Step 6: Write tests**

File: `src/pages/Contact/ContactForm.test.tsx`

```tsx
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
```

- [ ] **Step 7: Run tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 8: Commit**

```bash
git add src/pages/Contact/ src/utils/ src/App.tsx
git commit -m "feat: add Contact page with form and EmailJS integration"
```

---

### Task 5: Wizard Types + Config Data

**Files:**
- Create: `src/pages/Gwizard/config/types.ts`
- Create: `src/pages/Gwizard/config/bodyShapes.ts`
- Create: `src/pages/Gwizard/config/woods.ts`
- Create: `src/pages/Gwizard/config/necks.ts`
- Create: `src/pages/Gwizard/config/scales.ts`
- Create: `src/pages/Gwizard/config/fretboards.ts`
- Create: `src/pages/Gwizard/config/pickups.ts`
- Create: `src/pages/Gwizard/config/hardware.ts`
- Create: `src/pages/Gwizard/config/finishes.ts`
- Create: `src/pages/Gwizard/config/steps.ts`
- Create: `src/pages/Gwizard/config/index.ts`

**Interfaces:**
- Produces: All wizard types (`WizardState`, `WizardOption`, `StepConfig`) and config arrays exported from `src/pages/Gwizard/config/index.ts`

- [ ] **Step 1: Write failing test for config data integrity**

File: `src/pages/Gwizard/config/config.test.ts`

```typescript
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/pages/Gwizard/config/config.test.ts
```

Expected: FAIL — modules not found.

- [ ] **Step 3: Create types**

File: `src/pages/Gwizard/config/types.ts`

```typescript
export type WizardOption = {
  id: string;
  label: string;
  description: string;
  color?: string;
};

export type StepConfig = {
  id: number;
  label: string;
  key: string;
};

export type WizardState = {
  bodyShape: string | null;
  bodyWood: string | null;
  hasTop: boolean;
  topWood: string | null;
  neckProfile: string | null;
  neckWood: string | null;
  scale: string | null;
  fretboardWood: string | null;
  fretboardRadius: string | null;
  frets: string | null;
  pickupConfig: string | null;
  bridgeType: string | null;
  tunerType: string | null;
  hardwareColor: string | null;
  finish: string | null;
  customColor: string | null;
};

export const INITIAL_WIZARD_STATE: WizardState = {
  bodyShape: null,
  bodyWood: null,
  hasTop: false,
  topWood: null,
  neckProfile: null,
  neckWood: null,
  scale: null,
  fretboardWood: null,
  fretboardRadius: null,
  frets: null,
  pickupConfig: null,
  bridgeType: null,
  tunerType: null,
  hardwareColor: null,
  finish: null,
  customColor: null,
};
```

- [ ] **Step 4: Create config files**

File: `src/pages/Gwizard/config/bodyShapes.ts`

```typescript
import type { WizardOption } from "./types";

export const bodyShapes: WizardOption[] = [
  { id: "stratocaster", label: "Stratocaster", description: "Classic double cutaway, versatile and comfortable" },
  { id: "telecaster", label: "Telecaster", description: "Single cutaway, bright and punchy tone" },
  { id: "les-paul", label: "Les Paul", description: "Single cutaway, thick and warm sustain" },
  { id: "custom-salum", label: "Custom Salum", description: "Original Salum Guitars design, modern offset shape" },
];
```

File: `src/pages/Gwizard/config/woods.ts`

```typescript
import type { WizardOption } from "./types";

export const bodyWoods: WizardOption[] = [
  { id: "alder", label: "Alder", description: "Balanced tone, versatile", color: "#c4956a" },
  { id: "ash", label: "Ash", description: "Bright, snappy attack", color: "#d4b896" },
  { id: "mahogany", label: "Mahogany", description: "Warm, rich midrange", color: "#8b4513" },
  { id: "basswood", label: "Basswood", description: "Neutral, even response", color: "#deb887" },
];

export const topWoods: WizardOption[] = [
  { id: "maple", label: "Maple", description: "Bright, adds snap and clarity", color: "#f5deb3" },
  { id: "flame-maple", label: "Flame Maple", description: "Figured grain, stunning visual", color: "#daa520" },
  { id: "quilted-maple", label: "Quilted Maple", description: "3D quilted pattern, eye-catching", color: "#cd853f" },
  { id: "walnut", label: "Walnut", description: "Warm tone, dark elegant grain", color: "#5c4033" },
];

export const neckWoods: WizardOption[] = [
  { id: "maple", label: "Maple", description: "Bright, snappy feel", color: "#f5deb3" },
  { id: "roasted-maple", label: "Roasted Maple", description: "Stability and warmth, darker look", color: "#a0522d" },
];

export const fretboardWoods: WizardOption[] = [
  { id: "rosewood", label: "Rosewood", description: "Warm, smooth feel", color: "#65000b" },
  { id: "ebony", label: "Ebony", description: "Fast, tight response", color: "#1c1c1c" },
  { id: "maple", label: "Maple", description: "Bright, snappy articulation", color: "#f5deb3" },
];
```

File: `src/pages/Gwizard/config/necks.ts`

```typescript
import type { WizardOption } from "./types";

export const neckProfiles: WizardOption[] = [
  { id: "c", label: "C Profile", description: "Most common, comfortable all-round shape" },
  { id: "d", label: "D Profile", description: "Flatter back, great for fast playing" },
  { id: "s", label: "S Profile", description: "Salum signature — wizard neck with flatter contour following natural thumb movement" },
];
```

File: `src/pages/Gwizard/config/scales.ts`

```typescript
import type { WizardOption } from "./types";

export const scales: WizardOption[] = [
  { id: "25.5", label: "25.5\" (Fender)", description: "Brighter tension, snappy response" },
  { id: "24.75", label: "24.75\" (Gibson)", description: "Warmer, easier bends" },
  { id: "multiscale", label: "Multiscale / Fanned Fret", description: "Best of both — tight lows, comfortable highs" },
];
```

File: `src/pages/Gwizard/config/fretboards.ts`

```typescript
import type { WizardOption } from "./types";

export const fretboardRadii: WizardOption[] = [
  { id: "9.5", label: "9.5\"", description: "Rounder, comfortable for chords" },
  { id: "12", label: "12\"", description: "Flatter, great for bends and speed" },
  { id: "compound", label: "Compound (10\"-16\")", description: "Round at nut, flat at heel — best of both" },
];

export const fretCounts: WizardOption[] = [
  { id: "21", label: "21 Frets", description: "Vintage style" },
  { id: "22", label: "22 Frets", description: "Standard modern" },
  { id: "24", label: "24 Frets", description: "Extended range, two full octaves" },
];
```

File: `src/pages/Gwizard/config/pickups.ts`

```typescript
import type { WizardOption } from "./types";

export const pickupConfigs: WizardOption[] = [
  { id: "sss", label: "SSS", description: "Three single coils — bright, clean, versatile" },
  { id: "hsh", label: "HSH", description: "Humbucker-Single-Humbucker — maximum versatility" },
  { id: "hh", label: "HH", description: "Dual humbuckers — thick, powerful, heavy" },
  { id: "h", label: "Humbucker (Bridge)", description: "Single bridge humbucker — raw, direct, aggressive" },
];
```

File: `src/pages/Gwizard/config/hardware.ts`

```typescript
import type { WizardOption } from "./types";

export const bridgeTypes: WizardOption[] = [
  { id: "tremolo", label: "Tremolo", description: "Vibrato arm for pitch modulation" },
  { id: "fixed", label: "Fixed (Hardtail)", description: "Maximum sustain and tuning stability" },
  { id: "tune-o-matic", label: "Tune-o-matic", description: "Classic adjustable bridge, great intonation" },
];

export const tunerTypes: WizardOption[] = [
  { id: "standard", label: "Standard", description: "Traditional open-gear tuners" },
  { id: "locking", label: "Locking", description: "Fast string changes, better tuning stability" },
];

export const hardwareColors: WizardOption[] = [
  { id: "chrome", label: "Chrome", description: "Classic bright silver", color: "#c0c0c0" },
  { id: "black", label: "Black", description: "Stealth matte black", color: "#2a2a2a" },
  { id: "gold", label: "Gold", description: "Premium gold finish", color: "#d4a843" },
];
```

File: `src/pages/Gwizard/config/finishes.ts`

```typescript
import type { WizardOption } from "./types";

export const finishes: WizardOption[] = [
  { id: "sunburst", label: "Sunburst", description: "Classic gradient from center to dark edges", color: "sunburst" },
  { id: "natural", label: "Natural", description: "Transparent — shows the wood grain", color: "natural" },
  { id: "black", label: "Solid Black", description: "Deep gloss black", color: "#1a1a1a" },
  { id: "white", label: "Solid White", description: "Clean arctic white", color: "#f0f0f0" },
  { id: "custom", label: "Custom Color", description: "Pick any color you want", color: "custom" },
];
```

File: `src/pages/Gwizard/config/steps.ts`

```typescript
import type { StepConfig } from "./types";

export const WIZARD_STEPS: StepConfig[] = [
  { id: 1, label: "Body Shape", key: "bodyShape" },
  { id: 2, label: "Body Wood", key: "bodyWood" },
  { id: 3, label: "Top", key: "top" },
  { id: 4, label: "Neck", key: "neck" },
  { id: 5, label: "Scale", key: "scale" },
  { id: 6, label: "Fretboard", key: "fretboard" },
  { id: 7, label: "Pickups", key: "pickups" },
  { id: 8, label: "Hardware", key: "hardware" },
  { id: 9, label: "Finish", key: "finish" },
  { id: 10, label: "Summary", key: "summary" },
];
```

- [ ] **Step 5: Create barrel export**

File: `src/pages/Gwizard/config/index.ts`

```typescript
export type { WizardOption, StepConfig, WizardState } from "./types";
export { INITIAL_WIZARD_STATE } from "./types";
export { bodyShapes } from "./bodyShapes";
export { bodyWoods, topWoods, neckWoods, fretboardWoods } from "./woods";
export { neckProfiles } from "./necks";
export { scales } from "./scales";
export { fretboardRadii, fretCounts } from "./fretboards";
export { pickupConfigs } from "./pickups";
export { bridgeTypes, tunerTypes, hardwareColors } from "./hardware";
export { finishes } from "./finishes";
export { WIZARD_STEPS } from "./steps";
```

- [ ] **Step 6: Run tests**

```bash
npx vitest run src/pages/Gwizard/config/config.test.ts
```

Expected: All tests pass.

- [ ] **Step 7: Commit**

```bash
git add src/pages/Gwizard/config/
git commit -m "feat: add wizard types and configuration data"
```

---

### Task 6: Wizard State Hook + Page Layout

**Files:**
- Create: `src/pages/Gwizard/hooks/useWizardState.ts`
- Create: `src/pages/Gwizard/components/ProgressBar.tsx`
- Create: `src/pages/Gwizard/components/StepLayout.tsx`
- Create: `src/pages/Gwizard/components/OptionCard.tsx`
- Create: `src/pages/Gwizard/GwizardPage.tsx`
- Create: `src/pages/Gwizard/index.ts`
- Modify: `src/App.tsx` — import `GwizardPage` for `/gwizard` route

**Interfaces:**
- Consumes: `WizardState`, `INITIAL_WIZARD_STATE`, `WIZARD_STEPS` from `src/pages/Gwizard/config`
- Produces: `useWizardState` hook, `ProgressBar`, `StepLayout`, `OptionCard` components, `GwizardPage`

- [ ] **Step 1: Write failing test for useWizardState**

File: `src/pages/Gwizard/hooks/useWizardState.test.ts`

```typescript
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/pages/Gwizard/hooks/useWizardState.test.ts
```

Expected: FAIL — module not found.

- [ ] **Step 3: Implement useWizardState**

File: `src/pages/Gwizard/hooks/useWizardState.ts`

```typescript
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
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npx vitest run src/pages/Gwizard/hooks/useWizardState.test.ts
```

Expected: All tests pass.

- [ ] **Step 5: Create ProgressBar**

File: `src/pages/Gwizard/components/ProgressBar.tsx`

```tsx
import { WIZARD_STEPS } from "../config";

type ProgressBarProps = {
  currentStep: number;
  onStepClick: (step: number) => void;
};

export const ProgressBar = ({ currentStep, onStepClick }: ProgressBarProps) => {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-2">
      {WIZARD_STEPS.map((step) => (
        <button
          key={step.id}
          onClick={() => onStepClick(step.id)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs whitespace-nowrap transition-colors ${
            step.id === currentStep
              ? "bg-accent text-dark font-semibold"
              : step.id < currentStep
                ? "bg-surface-light text-accent cursor-pointer hover:bg-accent/20"
                : "bg-surface text-muted cursor-default"
          }`}
        >
          <span>{step.id}</span>
          <span className="hidden sm:inline">{step.label}</span>
        </button>
      ))}
    </div>
  );
};
```

- [ ] **Step 6: Create OptionCard**

File: `src/pages/Gwizard/components/OptionCard.tsx`

```tsx
type OptionCardProps = {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  colorPreview?: string;
};

export const OptionCard = ({ label, description, selected, onClick, colorPreview }: OptionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-lg border transition-all ${
        selected
          ? "border-accent bg-accent/10 ring-1 ring-accent"
          : "border-surface-light bg-surface hover:border-muted"
      }`}
    >
      <div className="flex items-center gap-3">
        {colorPreview && (
          <div
            className="w-8 h-8 rounded-full border border-surface-light shrink-0"
            style={{ backgroundColor: colorPreview }}
          />
        )}
        <div>
          <p className={`font-medium ${selected ? "text-accent" : "text-light"}`}>{label}</p>
          {description && <p className="text-sm text-muted mt-0.5">{description}</p>}
        </div>
      </div>
    </button>
  );
};
```

- [ ] **Step 7: Create StepLayout**

File: `src/pages/Gwizard/components/StepLayout.tsx`

```tsx
type StepLayoutProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
  isFirstStep?: boolean;
};

export const StepLayout = ({
  title,
  description,
  children,
  onNext,
  onBack,
  canProceed,
  isFirstStep = false,
}: StepLayoutProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-light">{title}</h2>
        {description && <p className="text-sm text-muted mt-1">{description}</p>}
      </div>
      <div className="space-y-3">{children}</div>
      <div className="flex gap-3 pt-4">
        {!isFirstStep && (
          <button
            onClick={onBack}
            className="px-6 py-2 rounded border border-surface-light text-muted hover:text-light hover:border-muted transition-colors"
          >
            Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={!canProceed}
          className="px-6 py-2 rounded bg-accent text-dark font-semibold hover:bg-accent-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};
```

- [ ] **Step 8: Create GwizardPage shell**

File: `src/pages/Gwizard/GwizardPage.tsx`

```tsx
import { useWizardState } from "./hooks/useWizardState";
import { ProgressBar } from "./components/ProgressBar";

export const GwizardPage = () => {
  const wizard = useWizardState();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={wizard.currentStep} onStepClick={wizard.goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <p className="text-muted">Step {wizard.currentStep} — content coming soon</p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="aspect-[2/3] bg-surface rounded-lg flex items-center justify-center text-muted border border-surface-light">
            [ Guitar Preview ]
          </div>
        </div>
      </div>
    </div>
  );
};
```

File: `src/pages/Gwizard/index.ts`

```typescript
export { GwizardPage } from "./GwizardPage";
```

- [ ] **Step 9: Wire into App**

Modify `src/App.tsx` — replace the gwizard placeholder route:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Navbar, Footer } from "./components";
import { HomePage } from "./pages/Home";
import { ContactPage } from "./pages/Contact";
import { GwizardPage } from "./pages/Gwizard";

export const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-dark text-light flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gwizard" element={<GwizardPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};
```

- [ ] **Step 10: Run all tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 11: Commit**

```bash
git add src/pages/Gwizard/hooks/ src/pages/Gwizard/components/ProgressBar.tsx src/pages/Gwizard/components/OptionCard.tsx src/pages/Gwizard/components/StepLayout.tsx src/pages/Gwizard/GwizardPage.tsx src/pages/Gwizard/index.ts src/App.tsx
git commit -m "feat: add wizard state hook, progress bar, and page layout"
```

---

### Task 7: SVG Guitar Components

**Files:**
- Create: `src/pages/Gwizard/components/svg/types.ts`
- Create: `src/pages/Gwizard/components/svg/StratocasterSVG.tsx`
- Create: `src/pages/Gwizard/components/svg/TelecasterSVG.tsx`
- Create: `src/pages/Gwizard/components/svg/LesPaulSVG.tsx`
- Create: `src/pages/Gwizard/components/svg/CustomSalumSVG.tsx`
- Create: `src/pages/Gwizard/components/svg/index.ts`

**Interfaces:**
- Produces: `GuitarSVGProps` type and 4 guitar SVG components exported from `src/pages/Gwizard/components/svg/index.ts`. Each component accepts `GuitarSVGProps` and renders a full guitar SVG.

- [ ] **Step 1: Define SVG types**

File: `src/pages/Gwizard/components/svg/types.ts`

```typescript
export type GuitarSVGProps = {
  bodyFill: string;
  topFill?: string;
  neckFill: string;
  fretboardFill: string;
  pickupConfig: "sss" | "hsh" | "hh" | "h" | null;
  hardwareColor: string;
  finishFill?: string;
  finishType?: string;
};
```

- [ ] **Step 2: Create StratocasterSVG**

File: `src/pages/Gwizard/components/svg/StratocasterSVG.tsx`

```tsx
import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,195 C68,190 50,183 40,175 C28,165 24,170 20,185 C14,208 12,240 14,270 C16,295 14,315 18,340 C24,370 36,400 56,425 C76,448 92,458 100,460 C108,458 124,448 144,425 C164,400 176,370 182,340 C186,315 184,295 186,270 C188,240 186,208 180,185 C176,170 172,165 160,175 C150,183 132,190 118,195";

const HEADSTOCK_PATH =
  "M84,10 C84,4 88,0 100,0 C112,0 116,4 116,10 L116,75 L84,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const pickup = (x: number, y: number, w: number, h: number) => (
    <rect x={x} y={y} width={w} height={h} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => pickup(x, y, 20, 8);
  const humbucker = (x: number, y: number) => pickup(x, y, 28, 14);

  switch (config) {
    case "sss": return <>{single(90, 280)}{single(90, 320)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 278)}{single(90, 320)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 290)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const StratocasterSVG = ({
  bodyFill,
  topFill,
  neckFill,
  fretboardFill,
  pickupConfig,
  hardwareColor,
  finishFill,
  finishType,
}: GuitarSVGProps) => {
  const bodyColor = finishType === "natural" || !finishFill ? bodyFill : finishFill;

  return (
    <svg viewBox="0 0 200 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Neck (behind body) */}
      <rect x={88} y={70} width={24} height={140} rx={2} fill={neckFill} />

      {/* Body */}
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />

      {/* Top overlay */}
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}

      {/* Sunburst gradient */}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-strat" cx="50%" cy="55%" r="50%">
              <stop offset="40%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-strat)" />
        </>
      )}

      {/* Headstock */}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />

      {/* Tuners */}
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={76} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={124} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}

      {/* Nut */}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />

      {/* Fretboard */}
      <rect x={89} y={75} width={22} height={130} rx={1} fill={fretboardFill} />

      {/* Fret lines */}
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}

      {/* Fret dots */}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}

      {/* Pickups */}
      {renderPickups(pickupConfig, hardwareColor)}

      {/* Bridge */}
      <rect x={85} y={385} width={30} height={12} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />

      {/* Knobs */}
      <circle cx={145} cy={390} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={155} cy={415} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />

      {/* Output jack */}
      <circle cx={165} cy={440} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
```

- [ ] **Step 3: Create TelecasterSVG**

File: `src/pages/Gwizard/components/svg/TelecasterSVG.tsx`

```tsx
import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,195 C60,193 35,200 22,220 C12,240 10,270 10,300 C10,340 14,370 22,400 C32,430 58,455 100,460 C142,455 168,430 178,400 C186,370 190,340 190,300 C190,270 188,240 178,220 C168,202 150,190 140,185 C130,180 124,190 118,195";

const HEADSTOCK_PATH =
  "M84,10 C84,4 88,0 100,0 C112,0 116,4 116,10 L116,75 L84,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 280)}{single(90, 320)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 278)}{single(90, 320)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 290)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const TelecasterSVG = ({
  bodyFill,
  topFill,
  neckFill,
  fretboardFill,
  pickupConfig,
  hardwareColor,
  finishFill,
  finishType,
}: GuitarSVGProps) => {
  const bodyColor = finishType === "natural" || !finishFill ? bodyFill : finishFill;

  return (
    <svg viewBox="0 0 200 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x={88} y={70} width={24} height={140} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-tele" cx="50%" cy="55%" r="50%">
              <stop offset="40%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-tele)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={76} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={124} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={75} width={22} height={130} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={82} y={380} width={36} height={16} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={60} cy={400} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={60} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <rect x={165} y={410} width={12} height={8} rx={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
```

- [ ] **Step 4: Create LesPaulSVG**

File: `src/pages/Gwizard/components/svg/LesPaulSVG.tsx`

```tsx
import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,200 C55,198 28,210 16,235 C6,260 2,295 4,330 C6,365 14,395 30,420 C48,445 74,462 100,465 C126,462 152,445 170,420 C186,395 194,365 196,330 C198,295 194,260 184,235 C174,215 160,200 150,192 C140,184 132,190 118,200";

const HEADSTOCK_PATH =
  "M80,5 C80,2 85,0 100,0 C115,0 120,2 120,5 L120,80 L80,80 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 290)}{single(90, 325)}{single(90, 360)}</>;
    case "hsh": return <>{humbucker(86, 288)}{single(90, 325)}{humbucker(86, 355)}</>;
    case "hh": return <>{humbucker(86, 295)}{humbucker(86, 355)}</>;
    case "h": return humbucker(86, 355);
    default: return null;
  }
};

export const LesPaulSVG = ({
  bodyFill,
  topFill,
  neckFill,
  fretboardFill,
  pickupConfig,
  hardwareColor,
  finishFill,
  finishType,
}: GuitarSVGProps) => {
  const bodyColor = finishType === "natural" || !finishFill ? bodyFill : finishFill;

  return (
    <svg viewBox="0 0 200 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x={88} y={75} width={24} height={135} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-lp" cx="50%" cy="55%" r="50%">
              <stop offset="30%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-lp)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[18, 33, 48].map((y) => (
        <g key={y}>
          <circle cx={72} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={128} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={84} y={77} width={32} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={80} width={22} height={128} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 90 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[110, 130, 150, 170].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={85} y={385} width={30} height={8} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <rect x={88} y={398} width={24} height={6} rx={1} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={70} cy={395} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={130} cy={395} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={70} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={130} cy={425} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <rect x={90} y={445} width={8} height={4} rx={2} fill={hardwareColor} />
    </svg>
  );
};
```

- [ ] **Step 5: Create CustomSalumSVG**

File: `src/pages/Gwizard/components/svg/CustomSalumSVG.tsx`

```tsx
import type { GuitarSVGProps } from "./types";

const BODY_PATH =
  "M82,190 C62,185 38,178 28,170 C16,160 12,165 10,182 C6,210 4,245 8,280 C12,310 10,335 14,360 C20,392 35,418 58,438 C78,455 92,462 104,462 C118,460 138,448 155,430 C170,412 180,388 186,360 C190,335 188,310 190,280 C192,250 190,218 185,192 C182,178 178,175 170,182 C158,192 136,195 118,190";

const HEADSTOCK_PATH =
  "M82,8 C82,3 87,0 100,0 C113,0 118,3 118,8 L118,75 L82,75 Z";

const renderPickups = (config: GuitarSVGProps["pickupConfig"], color: string) => {
  const humbucker = (x: number, y: number) => (
    <rect x={x} y={y} width={28} height={14} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );
  const single = (x: number, y: number) => (
    <rect x={x} y={y} width={20} height={8} rx={2} fill={color} stroke="#333" strokeWidth={0.5} />
  );

  switch (config) {
    case "sss": return <>{single(90, 278)}{single(90, 318)}{single(90, 358)}</>;
    case "hsh": return <>{humbucker(86, 276)}{single(90, 318)}{humbucker(86, 353)}</>;
    case "hh": return <>{humbucker(86, 288)}{humbucker(86, 353)}</>;
    case "h": return humbucker(86, 353);
    default: return null;
  }
};

export const CustomSalumSVG = ({
  bodyFill,
  topFill,
  neckFill,
  fretboardFill,
  pickupConfig,
  hardwareColor,
  finishFill,
  finishType,
}: GuitarSVGProps) => {
  const bodyColor = finishType === "natural" || !finishFill ? bodyFill : finishFill;

  return (
    <svg viewBox="0 0 200 480" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x={88} y={70} width={24} height={130} rx={2} fill={neckFill} />
      <path d={BODY_PATH} fill={bodyColor} stroke="#333" strokeWidth={0.5} />
      {topFill && <path d={BODY_PATH} fill={topFill} opacity={0.5} />}
      {finishType === "sunburst" && (
        <>
          <defs>
            <radialGradient id="sunburst-cs" cx="45%" cy="52%" r="50%">
              <stop offset="35%" stopColor="transparent" />
              <stop offset="100%" stopColor="#1a0800" stopOpacity={0.85} />
            </radialGradient>
          </defs>
          <path d={BODY_PATH} fill="url(#sunburst-cs)" />
        </>
      )}
      <path d={HEADSTOCK_PATH} fill={neckFill} stroke="#333" strokeWidth={0.5} />
      {[20, 35, 50].map((y) => (
        <g key={y}>
          <circle cx={74} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
          <circle cx={126} cy={y} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
        </g>
      ))}
      <rect x={86} y={72} width={28} height={3} rx={1} fill={hardwareColor} />
      <rect x={89} y={75} width={22} height={128} rx={1} fill={fretboardFill} />
      {Array.from({ length: 12 }, (_, i) => 85 + i * 10).map((y) => (
        <line key={y} x1={89} y1={y} x2={111} y2={y} stroke={hardwareColor} strokeWidth={0.5} />
      ))}
      {[105, 125, 145, 165].map((y) => (
        <circle key={y} cx={100} cy={y} r={1.5} fill="#ddd" />
      ))}
      {renderPickups(pickupConfig, hardwareColor)}
      <rect x={84} y={383} width={32} height={12} rx={2} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
      <circle cx={55} cy={410} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={55} cy={436} r={6} fill="#222" stroke={hardwareColor} strokeWidth={1} />
      <circle cx={160} cy={440} r={4} fill={hardwareColor} stroke="#333" strokeWidth={0.3} />
    </svg>
  );
};
```

- [ ] **Step 6: Create barrel export**

File: `src/pages/Gwizard/components/svg/index.ts`

```typescript
export type { GuitarSVGProps } from "./types";
export { StratocasterSVG } from "./StratocasterSVG";
export { TelecasterSVG } from "./TelecasterSVG";
export { LesPaulSVG } from "./LesPaulSVG";
export { CustomSalumSVG } from "./CustomSalumSVG";
```

- [ ] **Step 7: Write smoke test**

File: `src/pages/Gwizard/components/svg/svg.test.tsx`

```tsx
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
```

- [ ] **Step 8: Run tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 9: Commit**

```bash
git add src/pages/Gwizard/components/svg/
git commit -m "feat: add SVG guitar body components for all 4 shapes"
```

---

### Task 8: 2.5D Preview Component

**Files:**
- Create: `src/pages/Gwizard/hooks/useParallax.ts`
- Create: `src/pages/Gwizard/components/GuitarPreview.tsx`
- Modify: `src/pages/Gwizard/GwizardPage.tsx` — replace preview placeholder

**Interfaces:**
- Consumes: `GuitarSVGProps` and SVG components from `svg/index.ts`, `WizardState` from `config/types.ts`, wood config arrays from `config/woods.ts`
- Produces: `GuitarPreview` component that takes `WizardState` and renders the correct guitar SVG with fills

- [ ] **Step 1: Create useParallax hook**

File: `src/pages/Gwizard/hooks/useParallax.ts`

```typescript
import { useState, useCallback, type MouseEvent, type CSSProperties } from "react";

type ParallaxStyle = CSSProperties;

export const useParallax = (intensity: number = 8): {
  style: ParallaxStyle;
  handlers: {
    onMouseMove: (e: MouseEvent<HTMLDivElement>) => void;
    onMouseLeave: () => void;
  };
} => {
  const [style, setStyle] = useState<ParallaxStyle>({
    transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
    transition: "transform 0.1s ease-out",
  });

  const onMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      setStyle({
        transform: `perspective(800px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg)`,
        transition: "transform 0.1s ease-out",
      });
    },
    [intensity],
  );

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: "perspective(800px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.3s ease-out",
    });
  }, []);

  return { style, handlers: { onMouseMove, onMouseLeave } };
};
```

- [ ] **Step 2: Create GuitarPreview**

File: `src/pages/Gwizard/components/GuitarPreview.tsx`

```tsx
import type { WizardState } from "../config";
import { bodyWoods, topWoods, neckWoods, fretboardWoods, hardwareColors, finishes } from "../config";
import { useParallax } from "../hooks/useParallax";
import { StratocasterSVG, TelecasterSVG, LesPaulSVG, CustomSalumSVG } from "./svg";
import type { GuitarSVGProps } from "./svg";

const SHAPE_COMPONENTS: Record<string, React.FC<GuitarSVGProps>> = {
  stratocaster: StratocasterSVG,
  telecaster: TelecasterSVG,
  "les-paul": LesPaulSVG,
  "custom-salum": CustomSalumSVG,
};

const findColor = (options: { id: string; color?: string }[], id: string | null): string => {
  return options.find((o) => o.id === id)?.color ?? "#888";
};

const resolveFinishFill = (state: WizardState): { finishFill?: string; finishType?: string } => {
  if (!state.finish) return {};
  const finish = finishes.find((f) => f.id === state.finish);
  if (!finish) return {};
  if (state.finish === "natural") return { finishType: "natural" };
  if (state.finish === "sunburst") return { finishType: "sunburst" };
  if (state.finish === "custom") return { finishFill: state.customColor ?? "#888", finishType: "solid" };
  return { finishFill: finish.color, finishType: "solid" };
};

const mapStateToProps = (state: WizardState): GuitarSVGProps => {
  const { finishFill, finishType } = resolveFinishFill(state);
  return {
    bodyFill: findColor(bodyWoods, state.bodyWood),
    topFill: state.hasTop ? findColor(topWoods, state.topWood) : undefined,
    neckFill: findColor(neckWoods, state.neckWood),
    fretboardFill: findColor(fretboardWoods, state.fretboardWood),
    pickupConfig: state.pickupConfig as GuitarSVGProps["pickupConfig"],
    hardwareColor: findColor(hardwareColors, state.hardwareColor),
    finishFill,
    finishType,
  };
};

type GuitarPreviewProps = {
  state: WizardState;
};

export const GuitarPreview = ({ state }: GuitarPreviewProps) => {
  const { style, handlers } = useParallax(6);
  const ShapeComponent = state.bodyShape ? SHAPE_COMPONENTS[state.bodyShape] : null;
  const svgProps = mapStateToProps(state);

  return (
    <div
      className="aspect-[2/3] bg-surface rounded-lg border border-surface-light flex items-center justify-center p-6"
      style={style}
      {...handlers}
    >
      {ShapeComponent ? (
        <ShapeComponent {...svgProps} />
      ) : (
        <p className="text-muted text-sm text-center">Select a body shape to see the preview</p>
      )}
    </div>
  );
};
```

- [ ] **Step 3: Wire preview into GwizardPage**

Modify `src/pages/Gwizard/GwizardPage.tsx`:

```tsx
import { useWizardState } from "./hooks/useWizardState";
import { ProgressBar } from "./components/ProgressBar";
import { GuitarPreview } from "./components/GuitarPreview";

export const GwizardPage = () => {
  const wizard = useWizardState();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={wizard.currentStep} onStepClick={wizard.goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <p className="text-muted">Step {wizard.currentStep} — content coming soon</p>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuitarPreview state={wizard.state} />
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 4: Write test**

File: `src/pages/Gwizard/components/GuitarPreview.test.tsx`

```tsx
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
```

- [ ] **Step 5: Run tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/pages/Gwizard/hooks/useParallax.ts src/pages/Gwizard/components/GuitarPreview.tsx src/pages/Gwizard/components/GuitarPreview.test.tsx src/pages/Gwizard/GwizardPage.tsx
git commit -m "feat: add 2.5D guitar preview with parallax effect"
```

---

### Task 9: Wizard Step Components

**Files:**
- Create: `src/pages/Gwizard/components/StepBodyShape.tsx`
- Create: `src/pages/Gwizard/components/StepBodyWood.tsx`
- Create: `src/pages/Gwizard/components/StepTop.tsx`
- Create: `src/pages/Gwizard/components/StepNeck.tsx`
- Create: `src/pages/Gwizard/components/StepScale.tsx`
- Create: `src/pages/Gwizard/components/StepFretboard.tsx`
- Create: `src/pages/Gwizard/components/StepPickups.tsx`
- Create: `src/pages/Gwizard/components/StepHardware.tsx`
- Create: `src/pages/Gwizard/components/StepFinish.tsx`
- Create: `src/pages/Gwizard/components/index.ts`
- Modify: `src/pages/Gwizard/GwizardPage.tsx` — wire all steps

**Interfaces:**
- Consumes: `WizardState` from config, `StepLayout` and `OptionCard` from components, all config arrays
- Produces: 9 step components + updated `GwizardPage` with step rendering

All step components share this prop type:

```typescript
type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};
```

- [ ] **Step 1: Create StepBodyShape**

File: `src/pages/Gwizard/components/StepBodyShape.tsx`

```tsx
import type { WizardState } from "../config";
import { bodyShapes } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepBodyShape = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Body Shape"
      description="Choose the foundation of your guitar"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
      isFirstStep
    >
      {bodyShapes.map((shape) => (
        <OptionCard
          key={shape.id}
          label={shape.label}
          description={shape.description}
          selected={state.bodyShape === shape.id}
          onClick={() => onUpdate({ bodyShape: shape.id })}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 2: Create StepBodyWood**

File: `src/pages/Gwizard/components/StepBodyWood.tsx`

```tsx
import type { WizardState } from "../config";
import { bodyWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepBodyWood = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Body Wood"
      description="Select the tonewood for your guitar body"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {bodyWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.bodyWood === wood.id}
          onClick={() => onUpdate({ bodyWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 3: Create StepTop**

File: `src/pages/Gwizard/components/StepTop.tsx`

```tsx
import type { WizardState } from "../config";
import { topWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepTop = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Top"
      description="Add a figured wood top for visual impact and tonal character"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <div className="flex gap-3">
        <button
          onClick={() => onUpdate({ hasTop: false, topWood: null })}
          className={`flex-1 py-3 rounded font-medium transition-colors ${
            !state.hasTop
              ? "bg-accent text-dark"
              : "bg-surface border border-surface-light text-muted hover:border-muted"
          }`}
        >
          No Top
        </button>
        <button
          onClick={() => onUpdate({ hasTop: true })}
          className={`flex-1 py-3 rounded font-medium transition-colors ${
            state.hasTop
              ? "bg-accent text-dark"
              : "bg-surface border border-surface-light text-muted hover:border-muted"
          }`}
        >
          Add Top
        </button>
      </div>
      {state.hasTop && (
        <div className="space-y-3 mt-4">
          {topWoods.map((wood) => (
            <OptionCard
              key={wood.id}
              label={wood.label}
              description={wood.description}
              selected={state.topWood === wood.id}
              onClick={() => onUpdate({ topWood: wood.id })}
              colorPreview={wood.color}
            />
          ))}
        </div>
      )}
    </StepLayout>
  );
};
```

- [ ] **Step 4: Create StepNeck**

File: `src/pages/Gwizard/components/StepNeck.tsx`

```tsx
import type { WizardState } from "../config";
import { neckProfiles, neckWoods } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepNeck = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Neck"
      description="Choose the neck profile and wood"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Profile</h3>
      {neckProfiles.map((profile) => (
        <OptionCard
          key={profile.id}
          label={profile.label}
          description={profile.description}
          selected={state.neckProfile === profile.id}
          onClick={() => onUpdate({ neckProfile: profile.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Wood</h3>
      {neckWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.neckWood === wood.id}
          onClick={() => onUpdate({ neckWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 5: Create StepScale**

File: `src/pages/Gwizard/components/StepScale.tsx`

```tsx
import type { WizardState } from "../config";
import { scales } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepScale = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Scale Length"
      description="Defines string tension and tonal character"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {scales.map((scale) => (
        <OptionCard
          key={scale.id}
          label={scale.label}
          description={scale.description}
          selected={state.scale === scale.id}
          onClick={() => onUpdate({ scale: scale.id })}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 6: Create StepFretboard**

File: `src/pages/Gwizard/components/StepFretboard.tsx`

```tsx
import type { WizardState } from "../config";
import { fretboardWoods, fretboardRadii, fretCounts } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepFretboard = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Fretboard"
      description="Configure the playing surface"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Wood</h3>
      {fretboardWoods.map((wood) => (
        <OptionCard
          key={wood.id}
          label={wood.label}
          description={wood.description}
          selected={state.fretboardWood === wood.id}
          onClick={() => onUpdate({ fretboardWood: wood.id })}
          colorPreview={wood.color}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Radius</h3>
      {fretboardRadii.map((radius) => (
        <OptionCard
          key={radius.id}
          label={radius.label}
          description={radius.description}
          selected={state.fretboardRadius === radius.id}
          onClick={() => onUpdate({ fretboardRadius: radius.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Frets</h3>
      {fretCounts.map((fret) => (
        <OptionCard
          key={fret.id}
          label={fret.label}
          description={fret.description}
          selected={state.frets === fret.id}
          onClick={() => onUpdate({ frets: fret.id })}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 7: Create StepPickups**

File: `src/pages/Gwizard/components/StepPickups.tsx`

```tsx
import type { WizardState } from "../config";
import { pickupConfigs } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepPickups = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Pickups"
      description="Choose your pickup configuration"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {pickupConfigs.map((config) => (
        <OptionCard
          key={config.id}
          label={config.label}
          description={config.description}
          selected={state.pickupConfig === config.id}
          onClick={() => onUpdate({ pickupConfig: config.id })}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 8: Create StepHardware**

File: `src/pages/Gwizard/components/StepHardware.tsx`

```tsx
import type { WizardState } from "../config";
import { bridgeTypes, tunerTypes, hardwareColors } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepHardware = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Hardware"
      description="Select bridge, tuners, and hardware finish"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Bridge</h3>
      {bridgeTypes.map((bridge) => (
        <OptionCard
          key={bridge.id}
          label={bridge.label}
          description={bridge.description}
          selected={state.bridgeType === bridge.id}
          onClick={() => onUpdate({ bridgeType: bridge.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Tuners</h3>
      {tunerTypes.map((tuner) => (
        <OptionCard
          key={tuner.id}
          label={tuner.label}
          description={tuner.description}
          selected={state.tunerType === tuner.id}
          onClick={() => onUpdate({ tunerType: tuner.id })}
        />
      ))}
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mt-6">Color</h3>
      {hardwareColors.map((color) => (
        <OptionCard
          key={color.id}
          label={color.label}
          description={color.description}
          selected={state.hardwareColor === color.id}
          onClick={() => onUpdate({ hardwareColor: color.id })}
          colorPreview={color.color}
        />
      ))}
    </StepLayout>
  );
};
```

- [ ] **Step 9: Create StepFinish**

File: `src/pages/Gwizard/components/StepFinish.tsx`

```tsx
import type { WizardState } from "../config";
import { finishes } from "../config";
import { StepLayout } from "./StepLayout";
import { OptionCard } from "./OptionCard";

type StepProps = {
  state: WizardState;
  onUpdate: (updates: Partial<WizardState>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
};

export const StepFinish = ({ state, onUpdate, onNext, onBack, canProceed }: StepProps) => {
  return (
    <StepLayout
      title="Finish"
      description="Choose the final look of your guitar"
      onNext={onNext}
      onBack={onBack}
      canProceed={canProceed}
    >
      {finishes.map((finish) => (
        <OptionCard
          key={finish.id}
          label={finish.label}
          description={finish.description}
          selected={state.finish === finish.id}
          onClick={() => onUpdate({ finish: finish.id, customColor: finish.id === "custom" ? state.customColor : null })}
          colorPreview={finish.color !== "sunburst" && finish.color !== "natural" && finish.color !== "custom" ? finish.color : undefined}
        />
      ))}
      {state.finish === "custom" && (
        <div className="flex items-center gap-4 mt-4 p-4 bg-surface rounded-lg border border-surface-light">
          <label className="text-sm text-muted">Pick a color:</label>
          <input
            type="color"
            value={state.customColor ?? "#c8915c"}
            onChange={(e) => onUpdate({ customColor: e.target.value })}
            className="w-10 h-10 rounded cursor-pointer bg-transparent border-none"
          />
          {state.customColor && (
            <div
              className="w-8 h-8 rounded-full border border-surface-light"
              style={{ backgroundColor: state.customColor }}
            />
          )}
        </div>
      )}
    </StepLayout>
  );
};
```

- [ ] **Step 10: Create barrel export for components**

File: `src/pages/Gwizard/components/index.ts`

```typescript
export { ProgressBar } from "./ProgressBar";
export { StepLayout } from "./StepLayout";
export { OptionCard } from "./OptionCard";
export { GuitarPreview } from "./GuitarPreview";
export { StepBodyShape } from "./StepBodyShape";
export { StepBodyWood } from "./StepBodyWood";
export { StepTop } from "./StepTop";
export { StepNeck } from "./StepNeck";
export { StepScale } from "./StepScale";
export { StepFretboard } from "./StepFretboard";
export { StepPickups } from "./StepPickups";
export { StepHardware } from "./StepHardware";
export { StepFinish } from "./StepFinish";
```

- [ ] **Step 11: Wire all steps into GwizardPage**

Modify `src/pages/Gwizard/GwizardPage.tsx`:

```tsx
import { useWizardState } from "./hooks/useWizardState";
import {
  ProgressBar,
  GuitarPreview,
  StepBodyShape,
  StepBodyWood,
  StepTop,
  StepNeck,
  StepScale,
  StepFretboard,
  StepPickups,
  StepHardware,
  StepFinish,
} from "./components";

export const GwizardPage = () => {
  const { currentStep, state, updateState, nextStep, prevStep, goToStep, canProceed } =
    useWizardState();

  const stepProps = {
    state,
    onUpdate: updateState,
    onNext: nextStep,
    onBack: prevStep,
    canProceed,
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepBodyShape {...stepProps} />;
      case 2: return <StepBodyWood {...stepProps} />;
      case 3: return <StepTop {...stepProps} />;
      case 4: return <StepNeck {...stepProps} />;
      case 5: return <StepScale {...stepProps} />;
      case 6: return <StepFretboard {...stepProps} />;
      case 7: return <StepPickups {...stepProps} />;
      case 8: return <StepHardware {...stepProps} />;
      case 9: return <StepFinish {...stepProps} />;
      case 10: return <p className="text-muted">Summary — coming next</p>;
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={currentStep} onStepClick={goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>{renderStep()}</div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuitarPreview state={state} />
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 12: Write test for step rendering**

File: `src/pages/Gwizard/GwizardPage.test.tsx`

```tsx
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
    expect(screen.getByText("Body Shape")).toBeInTheDocument();
    expect(screen.getByText("Stratocaster")).toBeInTheDocument();
  });

  it("navigates to next step after selection", async () => {
    const user = userEvent.setup();
    renderWizard();

    await user.click(screen.getByText("Stratocaster"));
    await user.click(screen.getByText("Next"));

    expect(screen.getByText("Body Wood")).toBeInTheDocument();
  });

  it("navigates back to previous step", async () => {
    const user = userEvent.setup();
    renderWizard();

    await user.click(screen.getByText("Stratocaster"));
    await user.click(screen.getByText("Next"));
    await user.click(screen.getByText("Back"));

    expect(screen.getByText("Body Shape")).toBeInTheDocument();
  });
});
```

- [ ] **Step 13: Run tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 14: Commit**

```bash
git add src/pages/Gwizard/components/ src/pages/Gwizard/GwizardPage.tsx src/pages/Gwizard/GwizardPage.test.tsx
git commit -m "feat: add all wizard step components with option selection"
```

---

### Task 10: Summary Step + Send Configuration

**Files:**
- Create: `src/pages/Gwizard/components/StepSummary.tsx`
- Modify: `src/pages/Gwizard/components/index.ts` — add StepSummary export
- Modify: `src/pages/Gwizard/GwizardPage.tsx` — wire StepSummary for step 10

**Interfaces:**
- Consumes: `WizardState` from config, `GuitarPreview` for final preview, `sendWizardEmail` from `src/utils/emailjs.ts`, all config arrays for label lookup
- Produces: Complete wizard with summary and email send

- [ ] **Step 1: Create StepSummary**

File: `src/pages/Gwizard/components/StepSummary.tsx`

```tsx
import { useState } from "react";

import { sendWizardEmail } from "../../../utils/emailjs";
import type { WizardState } from "../config";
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
} from "../config";

type StepSummaryProps = {
  state: WizardState;
  onBack: () => void;
  onReset: () => void;
};

type SendStatus = "idle" | "sending" | "success" | "error";

const findLabel = (options: { id: string; label: string }[], id: string | null): string => {
  return options.find((o) => o.id === id)?.label ?? "—";
};

const buildSummaryRows = (state: WizardState) => [
  { label: "Body Shape", value: findLabel(bodyShapes, state.bodyShape) },
  { label: "Body Wood", value: findLabel(bodyWoods, state.bodyWood) },
  { label: "Top", value: state.hasTop ? findLabel(topWoods, state.topWood) : "No top" },
  { label: "Neck Profile", value: findLabel(neckProfiles, state.neckProfile) },
  { label: "Neck Wood", value: findLabel(neckWoods, state.neckWood) },
  { label: "Scale", value: findLabel(scales, state.scale) },
  { label: "Fretboard Wood", value: findLabel(fretboardWoods, state.fretboardWood) },
  { label: "Fretboard Radius", value: findLabel(fretboardRadii, state.fretboardRadius) },
  { label: "Frets", value: findLabel(fretCounts, state.frets) },
  { label: "Pickups", value: findLabel(pickupConfigs, state.pickupConfig) },
  { label: "Bridge", value: findLabel(bridgeTypes, state.bridgeType) },
  { label: "Tuners", value: findLabel(tunerTypes, state.tunerType) },
  { label: "Hardware Color", value: findLabel(hardwareColors, state.hardwareColor) },
  {
    label: "Finish",
    value: state.finish === "custom"
      ? `Custom (${state.customColor})`
      : findLabel(finishes, state.finish),
  },
];

const formatForEmail = (rows: { label: string; value: string }[]): string => {
  return rows.map((r) => `${r.label}: ${r.value}`).join("\n");
};

export const StepSummary = ({ state, onBack, onReset }: StepSummaryProps) => {
  const [sendStatus, setSendStatus] = useState<SendStatus>("idle");
  const rows = buildSummaryRows(state);

  const handleSend = async () => {
    setSendStatus("sending");
    try {
      await sendWizardEmail({ configuration: formatForEmail(rows) });
      setSendStatus("success");
    } catch {
      setSendStatus("error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-light">Summary</h2>
        <p className="text-sm text-muted mt-1">Review your configuration</p>
      </div>

      <div className="bg-surface rounded-lg border border-surface-light overflow-hidden">
        {rows.map(({ label, value }, i) => (
          <div
            key={label}
            className={`flex justify-between px-4 py-3 ${i % 2 === 0 ? "bg-surface" : "bg-surface-light/30"}`}
          >
            <span className="text-muted text-sm">{label}</span>
            <span className="text-light text-sm font-medium">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 pt-4">
        <button
          onClick={onBack}
          className="px-6 py-2 rounded border border-surface-light text-muted hover:text-light hover:border-muted transition-colors"
        >
          Back
        </button>

        {sendStatus === "success" ? (
          <div className="text-center space-y-3">
            <p className="text-green-400 font-medium">Configuration sent to Salum Guitars!</p>
            <button
              onClick={onReset}
              className="px-6 py-2 rounded border border-accent text-accent hover:bg-accent hover:text-dark transition-colors"
            >
              Build Another Guitar
            </button>
          </div>
        ) : (
          <button
            onClick={handleSend}
            disabled={sendStatus === "sending"}
            className="w-full py-3 bg-accent text-dark font-semibold rounded hover:bg-accent-light transition-colors disabled:opacity-50"
          >
            {sendStatus === "sending" ? "Sending..." : "Send to Salum Guitars"}
          </button>
        )}

        {sendStatus === "error" && (
          <p className="text-red-400 text-sm text-center">Failed to send. Please try again.</p>
        )}
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Update components barrel export**

Add to `src/pages/Gwizard/components/index.ts`:

```typescript
export { StepSummary } from "./StepSummary";
```

(Append this line to the existing exports.)

- [ ] **Step 3: Wire StepSummary into GwizardPage**

Modify `src/pages/Gwizard/GwizardPage.tsx`:

```tsx
import { useWizardState } from "./hooks/useWizardState";
import {
  ProgressBar,
  GuitarPreview,
  StepBodyShape,
  StepBodyWood,
  StepTop,
  StepNeck,
  StepScale,
  StepFretboard,
  StepPickups,
  StepHardware,
  StepFinish,
  StepSummary,
} from "./components";

export const GwizardPage = () => {
  const { currentStep, state, updateState, nextStep, prevStep, goToStep, reset, canProceed } =
    useWizardState();

  const stepProps = {
    state,
    onUpdate: updateState,
    onNext: nextStep,
    onBack: prevStep,
    canProceed,
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <StepBodyShape {...stepProps} />;
      case 2: return <StepBodyWood {...stepProps} />;
      case 3: return <StepTop {...stepProps} />;
      case 4: return <StepNeck {...stepProps} />;
      case 5: return <StepScale {...stepProps} />;
      case 6: return <StepFretboard {...stepProps} />;
      case 7: return <StepPickups {...stepProps} />;
      case 8: return <StepHardware {...stepProps} />;
      case 9: return <StepFinish {...stepProps} />;
      case 10: return <StepSummary state={state} onBack={prevStep} onReset={reset} />;
      default: return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-mono text-accent mb-6">Gwizard</h1>
      <ProgressBar currentStep={currentStep} onStepClick={goToStep} />
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>{renderStep()}</div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <GuitarPreview state={state} />
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 4: Write test for StepSummary**

File: `src/pages/Gwizard/components/StepSummary.test.tsx`

```tsx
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
```

- [ ] **Step 5: Run all tests**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/pages/Gwizard/components/StepSummary.tsx src/pages/Gwizard/components/StepSummary.test.tsx src/pages/Gwizard/components/index.ts src/pages/Gwizard/GwizardPage.tsx
git commit -m "feat: add wizard summary step with EmailJS send"
```
