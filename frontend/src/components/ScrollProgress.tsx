
import { useEffect, useState } from "react";

/** Thin gradient bar at the top of the page showing how far you have scrolled. */
export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const next = max > 0 ? (h.scrollTop / max) * 100 : 0;

        setPct(Math.min(100, Math.max(0, next)));
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none"
      aria-hidden="true"
    >
      {/* Track */}
      <div className="h-full w-full bg-slate-300/30 dark:bg-slate-700/30">
        {/* Progress */}
        <div
          className="h-full rounded-r-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 shadow-[0_0_8px_rgba(168,85,247,0.45)] transition-[width] duration-150 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
