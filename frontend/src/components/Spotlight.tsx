
import type { MouseEvent, ReactNode } from "react";

/** Wrapper that adds a soft glow following the cursor (CSS in index.css: .spotlight). */
export function Spotlight({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const rect = element.getBoundingClientRect();

    element.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    element.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    // Move the glow away when the pointer leaves the wrapper.
    e.currentTarget.style.setProperty("--mx", "-999px");
    e.currentTarget.style.setProperty("--my", "-999px");
  };

  return (
    <div
      className={`spotlight relative ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}