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
