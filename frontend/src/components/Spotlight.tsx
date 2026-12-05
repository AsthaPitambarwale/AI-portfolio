import type { MouseEvent, ReactNode } from "react";

/** Wrapper that adds a soft glow following the cursor (CSS in index.css: .spotlight). */
export function Spotlight({ className = "", children }: { className?: string; children: ReactNode }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spotlight ${className}`} onMouseMove={onMove}>
      {children}
    </div>
  );
}
