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
