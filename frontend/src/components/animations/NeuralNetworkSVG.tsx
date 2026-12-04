import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/**
 * Animated feed-forward neural network (from the Deep Learning module).
 * Signals travel input -> hidden -> output while each layer lights up in sequence (forward pass).
 */
const LAYERS = [
  { x: 70, count: 4, label: "Input" },
  { x: 190, count: 5, label: "Hidden 1" },
  { x: 310, count: 5, label: "Hidden 2" },
  { x: 420, count: 3, label: "Output" },
];
const TOP = 70;
const BOTTOM = 330;

const yAt = (count: number, i: number) =>
  count === 1 ? (TOP + BOTTOM) / 2 : TOP + (i * (BOTTOM - TOP)) / (count - 1);

export function NeuralNetworkSVG({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  const edges: { x1: number; y1: number; x2: number; y2: number; layer: number; n: number }[] = [];
  LAYERS.slice(0, -1).forEach((l, li) => {
    const next = LAYERS[li + 1];
    for (let a = 0; a < l.count; a++) {
      for (let b = 0; b < next.count; b++) {
        edges.push({ x1: l.x, y1: yAt(l.count, a), x2: next.x, y2: yAt(next.count, b), layer: li, n: edges.length });
      }
    }
  });

  return (
    <svg
      viewBox="0 0 480 400"
      className={className}
      role="img"
      aria-label="Animated neural network: signals flow from the input layer through two hidden layers to the output layer"
    >
      <defs>
        <linearGradient id="nn-node" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <radialGradient id="nn-glow">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="240" cy="200" rx="230" ry="170" fill="url(#nn-glow)" opacity="0.35" />

      {/* connections */}
      {edges.map((e) => (
        <line key={e.n} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#6366f1" strokeOpacity="0.22" strokeWidth="1" />
      ))}

      {/* travelling signals (every 3rd edge keeps it readable) */}
      {!reduced &&
        edges
          .filter((e) => e.n % 3 === 0)
          .map((e) => (
            <circle key={`s${e.n}`} r="3" fill="#f0abfc">
              <animateMotion
                dur="2.4s"
                begin={`${(e.layer * 0.8 + (e.n % 7) * 0.12).toFixed(2)}s`}
                repeatCount="indefinite"
                path={`M${e.x1} ${e.y1} L${e.x2} ${e.y2}`}
              />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="2.4s" begin={`${(e.layer * 0.8 + (e.n % 7) * 0.12).toFixed(2)}s`} repeatCount="indefinite" />
            </circle>
          ))}

      {/* neurons */}
      {LAYERS.map((l, li) =>
        Array.from({ length: l.count }, (_, i) => (
          <g key={`${li}-${i}`}>
            <circle cx={l.x} cy={yAt(l.count, i)} r="13" fill="url(#nn-node)" stroke="#c4b5fd" strokeWidth="1.5">
              {!reduced && (
                <>
                  <animate attributeName="r" values="11;15;11" dur="2.4s" begin={`${li * 0.8}s`} repeatCount="indefinite" />
                  <animate attributeName="fill-opacity" values="0.65;1;0.65" dur="2.4s" begin={`${li * 0.8}s`} repeatCount="indefinite" />
                </>
              )}
            </circle>
          </g>
        )),
      )}

      {/* labels */}
      {LAYERS.map((l) => (
        <text key={l.label} x={l.x} y={365} textAnchor="middle" fontSize="12" fill="#94a3b8" fontFamily="system-ui, sans-serif">
          {l.label}
        </text>
      ))}
      <text x="240" y="36" textAnchor="middle" fontSize="13" fill="#c4b5fd" fontFamily="system-ui, sans-serif" letterSpacing="1">
        FORWARD PASS  →  PREDICTION
      </text>
    </svg>
  );
}
