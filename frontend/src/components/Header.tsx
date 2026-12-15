
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import profileImg from "../assets/profile.png";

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

  // Highlight the navigation link for the visible section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    NAV.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Update header appearance on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#f8fafc] px-3 pt-4 sm:px-6 dark:bg-slate-950 transition-colors duration-300">
      <div
        className={`max-w-5xl mx-auto border backdrop-blur-xl transition-all duration-300 ${isMenuOpen ? "rounded-3xl" : "rounded-full"
          } ${dark
            ? scrolled
              ? "bg-slate-950/90 border-indigo-500/30 shadow-xl shadow-indigo-950/20"
              : "bg-slate-950/75 border-indigo-500/20"
            : scrolled
              ? "bg-white/95 border-indigo-200 shadow-xl shadow-indigo-200/30"
              : "bg-white/85 border-slate-200 shadow-lg shadow-slate-200/20"
          }`}
      >
        <div className="flex items-center justify-between h-16 pl-3 pr-2 sm:pl-5 sm:pr-3">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 group"
            aria-label="Astha Pitambarwale - home"
          >
            <img
              src={profileImg}
              alt="Astha"
              className="w-9 h-9 rounded-xl object-cover shadow-lg shadow-indigo-900/40 group-hover:rotate-6 transition-transform"
            />

            <span className="leading-tight hidden sm:block">
              <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                Astha Pitambarwale
              </span>

              <span className="block text-[10px] tracking-widest uppercase text-slate-500 dark:text-slate-400">
                AI/ML · Full Stack
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main"
          >
            {NAV.map(({ id, label }) => {
              const isActive = id === active;

              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-4 py-2 text-xs font-medium rounded-full transition-colors ${isActive
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg shadow-indigo-900/40"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}

                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              title={dark ? "Light mode" : "Dark mode"}
              className="relative w-9 h-9 rounded-full border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-500/50 transition-colors"
            >
              <Sun
                className={`absolute inset-0 m-auto w-4 h-4 transition-all duration-300 ${dark
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                  }`}
              />

              <Moon
                className={`absolute inset-0 m-auto w-4 h-4 transition-all duration-300 ${dark
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                  }`}
              />
            </button>

            {/* Hire button */}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 hover:shadow-[0_0_24px_rgba(99,102,241,0.5)] transition-all"
            >
              Hire me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden w-9 h-9 rounded-full border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-colors"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            className="lg:hidden px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 animate-fade-in"
            aria-label="Mobile"
          >
            <div className="grid grid-cols-2 gap-2 mt-2">
              {NAV.map(({ id, label }) => {
                const isActive = id === active;

                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`px-4 py-3 text-sm rounded-xl border transition-all ${isActive
                        ? "border-indigo-500/50 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                        : "border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-indigo-500/40"
                      }`}
                  >
                    {label}
                  </a>
                );
              })}
            </div>

            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600"
            >
              Hire me
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
