import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

const read = (): Theme =>
  typeof document !== "undefined" && document.documentElement.classList.contains("light") ? "light" : "dark";

/** Dark/light theme. The class lives on <html> (set before paint by a script in index.html) and is saved in localStorage. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(read);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f8fafc" : "#0f172a");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* private mode - the choice just won't be remembered */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
}
