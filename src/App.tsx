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
