import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "learning", label: "AI/ML" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  // Highlight the nav link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Slightly stronger glass + shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-4 z-50 px-3 sm:px-6">
      <div
        className={`max-w-5xl mx-auto border backdrop-blur-xl transition-all duration-300 ${isMenuOpen ? "rounded-3xl" : "rounded-full"
          } ${scrolled
            ? "bg-slate-950/85 border-indigo-500/30 shadow-xl shadow-indigo-950/20"
            : "bg-slate-950/60 border-indigo-500/20"
          }`}
      >
        <div className="flex items-center justify-between h-16 pl-3 pr-2 sm:pl-5 sm:pr-3">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" aria-label="Astha Pitambarwale - home">
            <span className="w-9 h-9 rounded-xl to-indigo-600 p-0.5 flex items-center justify-center shadow-lg shadow-indigo-900/40 group-hover:rotate-6 transition-transform overflow-hidden">
              <img
                src="public/assets/profile.png"
                alt="Astha Pitambarwale"
                className="w-full h-full object-cover rounded-[10px]"
              />
            </span>
            <span className="leading-tight hidden sm:block">
              <span className="block text-sm font-semibold text-white">Astha Pitambarwale</span>
              <span className="block text-[10px] tracking-widest uppercase text-slate-500">AI/ML · Full Stack</span>
            </span>
          </a>

          {/* Desktop navigation with a sliding highlight */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV.map(({ id, label }) => {
              const isActive = id === active;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`relative px-4 py-2 text-xs font-medium rounded-full transition-colors ${isActive ? "" : "text-slate-400 hover:text-indigo-400"
                    }`}
                  style={isActive ? { color: "#fff" } : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg shadow-indigo-900/40"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
              className="relative w-9 h-9 rounded-full border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-colors"
            >
              <Sun className={`absolute inset-0 m-auto w-4 h-4 transition-all duration-300 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"}`} />
              <Moon className={`absolute inset-0 m-auto w-4 h-4 transition-all duration-300 ${dark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 hover:shadow-[0_0_24px_rgba(99,102,241,0.5)] transition-all"
            >
              Hire me <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              className="lg:hidden w-9 h-9 rounded-full border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-indigo-400 flex items-center justify-center transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden px-4 pb-4 pt-2 border-t border-slate-800 animate-fade-in" aria-label="Mobile">
            <div className="grid grid-cols-2 gap-2 mt-2">
              {NAV.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 text-sm rounded-xl border transition-all ${id === active
                      ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-400"
                      : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-indigo-500/40"
                    }`}
                >
                  {label}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600"
            >
              Hire me <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
