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
