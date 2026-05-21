import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import jiLogo from "../assets/Jis logo.png";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["RTD Model", "Sectors", "Services", "About", "Contact"];

  const scroll = (id) => {
    const el = document.getElementById(id.toLowerCase().replace(/\s+/g, "-"));
    el?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.0)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center"
        >
          <img src={jiLogo} alt="JIS Logo" className="h-14 w-14 object-contain" />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l}>
              <button
                onClick={() => scroll(l)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${
                  scrolled ? "text-slate-600" : "text-white/80 hover:text-white"
                }`}
              >
                {l}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => scroll("Contact")}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-teal-200"
              style={{ background: "linear-gradient(135deg, #0d7b7b, #1a9d9d)" }}
            >
              Get Started
            </button>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className={`md:hidden transition-colors ${scrolled ? "text-slate-800" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 pb-6 shadow-xl">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => scroll(l)}
              className="flex w-full items-center justify-between py-3.5 text-slate-700 font-medium border-b border-slate-50 hover:text-blue-600 transition-colors text-sm"
            >
              {l} <ChevronRight size={14} className="text-slate-400" />
            </button>
          ))}
          <button
            onClick={() => scroll("Contact")}
            className="mt-4 w-full py-3 rounded-xl text-white font-semibold text-sm"
            style={{ background: "linear-gradient(135deg, #0d7b7b, #1a9d9d)" }}
          >
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
