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
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 flex justify-between items-center px-8 py-4 border-b border-border bg-white/85 backdrop-blur-md">
        <Link to="/" className="font-bold">
          Rainier Lesondato II
        </Link>
        <nav>
          <ul className="flex gap-5 flex-wrap list-none m-0 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) =>
                    `text-sm ${
                      isActive
                        ? "text-neutral-900"
                        : "text-muted hover:text-neutral-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1 max-w-240 w-full mx-auto px-6 pt-12 pb-16">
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

      <footer className="py-6 text-center text-muted text-sm border-t border-border">
        © {new Date().getFullYear()} Rainier Lesondato
      </footer>
    </div>
  );
}
