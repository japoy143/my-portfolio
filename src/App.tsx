import { useState } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import { NAV_ITEMS } from "./data";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-20 border-b border-border bg-white/90 backdrop-blur-md">
        <div className="max-w-content mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="font-display font-semibold text-ink flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <span className="w-2 h-2 rounded-full bg-accent" />
            Rainier Lesondato II
          </Link>

          <nav className="hidden md:block">
            <ul className="flex gap-6 list-none m-0 p-0">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      `text-sm transition-colors ${
                        isActive
                          ? "text-ink font-medium"
                          : "text-muted hover:text-ink"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 border border-border rounded-lg"
          >
            <span
              className={`block w-4.5 h-[1.5px] bg-ink transition-transform ${
                menuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block w-4.5 h-[1.5px] bg-ink transition-opacity ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-4.5 h-[1.5px] bg-ink transition-transform ${
                menuOpen ? "-translate-y-1.5-rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {menuOpen && (
          <nav className="md:hidden border-t border-border bg-white">
            <ul className="list-none m-0 p-2 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-sm ${
                        isActive
                          ? "bg-accent-soft text-accent font-medium"
                          : "text-muted"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-content w-full mx-auto px-6 pt-10 md:pt-14 pb-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="py-6 text-center text-muted text-sm border-t border-border px-6">
        © {new Date().getFullYear()} Rainier Lesondato · Remote automation & VA
        services worldwide
      </footer>
    </div>
  );
}
