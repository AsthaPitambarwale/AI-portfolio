
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/** Number that counts up once when it scrolls into view. */
export function CountUp({
  to,
  suffix = "",
  duration = 1400,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (reduced || !ref.current) return;

    let raf = 0;
    const el = ref.current;

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      io.disconnect();

      const t0 = performance.now();

      const tick = (now: number) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);

        setValue(Math.round(to * eased));

        if (p < 1) {
          raf = requestAnimationFrame(tick);
        }
      };

      raf = requestAnimationFrame(tick);
    });

    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, reduced]);

  return (
    <span
      ref={ref}
      className="inline-block tabular-nums font-semibold tracking-tight"
    >
      {value}
      {suffix}
    </span>
  );
}
