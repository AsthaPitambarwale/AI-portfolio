import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/** Small looping SVG animations, one per course module. viewBox is 120 x 80. */
const STROKE = "#a5b4fc";
const ACCENT = "#f0abfc";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 120 80" className="w-full h-full" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** Python & Data: a bell curve whose mean line sweeps left and right (statistics). */
export function DataAnimation() {
  const reduced = usePrefersReducedMotion();
  return (
    <Frame label="Normal distribution with a moving mean line">
      <line x1="8" y1="66" x2="112" y2="66" stroke={STROKE} strokeOpacity="0.4" />
      <path d="M8 66 C30 66 38 14 60 14 C82 14 90 66 112 66" fill="#6366f1" fillOpacity="0.18" stroke={STROKE} strokeWidth="1.6" />
      <line x1="60" y1="10" x2="60" y2="66" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="3 3">
        {!reduced && <animateTransform attributeName="transform" type="translate" values="-22 0;22 0;-22 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />}
      </line>
      {[26, 40, 52, 60, 68, 80, 94].map((x, i) => (
        <circle key={x} cx={x} cy={72 - (i % 3)} r="1.8" fill={ACCENT} fillOpacity="0.8" />
      ))}
    </Frame>
  );
}

/** Machine Learning: points + a regression line that is "fitted". */
export function RegressionAnimation() {
  const reduced = usePrefersReducedMotion();
  const pts = [[16, 62], [28, 54], [38, 56], [48, 42], [60, 40], [72, 30], [84, 28], [98, 16], [106, 20]];
  return (
    <Frame label="Linear regression line being fitted to data points">
      <line x1="10" y1="68" x2="112" y2="68" stroke={STROKE} strokeOpacity="0.35" />
      <line x1="10" y1="10" x2="10" y2="68" stroke={STROKE} strokeOpacity="0.35" />
      {pts.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill="#818cf8" />
      ))}
      <line x1="12" y1="64" x2="110" y2="14" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeDasharray="112" strokeDashoffset={reduced ? 0 : 112}>
        {!reduced && <animate attributeName="stroke-dashoffset" values="112;0;0;112" keyTimes="0;0.45;0.85;1" dur="4s" repeatCount="indefinite" />}
      </line>
    </Frame>
  );
}

/** Deep Learning: a 3x3 convolution kernel sliding over an image grid (CNN). */
export function ConvAnimation() {
  const reduced = usePrefersReducedMotion();
  const cell = 9;
  const ox = 33;
  const oy = 12;
  const positions = [0, 1, 2, 3].flatMap((c) => [[c, 0]]).concat([[3, 1], [2, 1], [1, 1], [0, 1]]);
  const values = positions.map(([c, r]) => `${c * cell} ${r * cell}`).join(";");
  return (
    <Frame label="Convolution kernel sliding across an image grid">
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} x={ox + (i % 6) * cell} y={oy + Math.floor(i / 6) * cell} width={cell - 1} height={cell - 1} rx="1" fill="#6366f1" fillOpacity={0.15 + ((i * 7) % 5) * 0.09} />
      ))}
      <g transform={`translate(${ox} ${oy})`}>
        <rect width={cell * 3 - 1} height={cell * 3 - 1} rx="2" fill={ACCENT} fillOpacity="0.2" stroke={ACCENT} strokeWidth="1.6">
          {!reduced && <animateTransform attributeName="transform" type="translate" values={values} dur="6s" calcMode="discrete" repeatCount="indefinite" />}
        </rect>
      </g>
      <text x="60" y="76" textAnchor="middle" fontSize="7" fill="#94a3b8" fontFamily="system-ui, sans-serif">3×3 kernel</text>
    </Frame>
  );
}

/** NLP & Transformers: self-attention - one token attends to the others with changing weights. */
export function AttentionAnimation() {
  const reduced = usePrefersReducedMotion();
  const xs = [14, 36, 58, 80, 102];
  return (
    <Frame label="Self-attention connections between tokens">
      {xs.map((x) => (
        <rect key={`t${x}`} x={x - 8} y="10" width="16" height="9" rx="2" fill="#6366f1" fillOpacity="0.5" />
      ))}
      {xs.map((x) => (
        <rect key={`b${x}`} x={x - 8} y="58" width="16" height="9" rx="2" fill="#6366f1" fillOpacity="0.5" />
      ))}
      {xs.map((x, i) => (
        <line key={x} x1={58} y1={19} x2={x} y2={58} stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeOpacity={0.5}>
          {!reduced && <animate attributeName="stroke-opacity" values="0.1;0.95;0.1" dur="3s" begin={`${i * 0.45}s`} repeatCount="indefinite" />}
        </line>
      ))}
      <rect x="50" y="10" width="16" height="9" rx="2" fill="none" stroke={ACCENT} strokeWidth="1.4" />
    </Frame>
  );
}

/** Generative AI: tokens being generated line by line with a blinking cursor. */
export function TypingAnimation() {
  const reduced = usePrefersReducedMotion();
  const lines = [88, 72, 96, 54];
  return (
    <Frame label="Text being generated token by token">
      <rect x="8" y="8" width="104" height="64" rx="8" fill="#0f172a" stroke={STROKE} strokeOpacity="0.4" />
      {lines.map((w, i) => (
        <rect key={i} x="16" y={18 + i * 13} width={reduced ? w : 0} height="6" rx="3" fill={i === lines.length - 1 ? ACCENT : "#818cf8"}>
          {!reduced && (
            <animate attributeName="width" values={`0;${w};${w};0`} keyTimes={`0;0.2;0.9;1`} dur="5s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
          )}
        </rect>
      ))}
      <path d="M96 12 l2.2 5 l5 2.2 l-5 2.2 l-2.2 5 l-2.2 -5 l-5 -2.2 l5 -2.2 z" fill={ACCENT}>
        {!reduced && <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />}
      </path>
    </Frame>
  );
}

/** MLOps: the continuous train -> deploy -> monitor loop. */
export function CycleAnimation() {
  const reduced = usePrefersReducedMotion();
  const nodes = [
    { a: -90, t: "Train" },
    { a: 30, t: "Deploy" },
    { a: 150, t: "Monitor" },
  ];
  return (
    <Frame label="MLOps loop: train, deploy, monitor">
      <circle cx="60" cy="40" r="24" fill="none" stroke={STROKE} strokeOpacity="0.35" strokeDasharray="4 4" />
      <g>
        {!reduced && <animateTransform attributeName="transform" type="rotate" from="0 60 40" to="360 60 40" dur="9s" repeatCount="indefinite" />}
        <circle cx="60" cy="16" r="3.5" fill={ACCENT} />
      </g>
      {nodes.map((n) => {
        const x = 60 + 24 * Math.cos((n.a * Math.PI) / 180);
        const y = 40 + 24 * Math.sin((n.a * Math.PI) / 180);
        return (
          <g key={n.t}>
            <circle cx={x} cy={y} r="8.5" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
            <text x={x} y={y + 2.2} textAnchor="middle" fontSize="5.4" fill="#e2e8f0" fontFamily="system-ui, sans-serif">{n.t}</text>
          </g>
        );
      })}
    </Frame>
  );
}

/** Machine Learning: K-Means clustering - centroids move to the centre of each colour group. */
export function KMeansAnimation() {
  const reduced = usePrefersReducedMotion();
  const groups = [
    { c: [30, 26], color: "#818cf8", start: [58, 44], dots: [[-8, -4], [2, -9], [9, 3], [-3, 8], [11, -5]] },
    { c: [90, 28], color: "#f0abfc", start: [62, 40], dots: [[-9, 2], [4, -8], [8, 6], [-4, 9], [-10, -6]] },
    { c: [60, 58], color: "#67e8f9", start: [64, 38], dots: [[-10, -2], [-2, 7], [9, 4], [5, -8], [-7, 8]] },
  ];
  return (
    <Frame label="K-Means clustering: centroids moving to cluster centres">
      {groups.map((g, gi) => (
        <g key={gi}>
          {g.dots.map(([dx, dy], i) => (
            <circle key={i} cx={g.c[0] + dx} cy={g.c[1] + dy} r="2.6" fill={g.color} fillOpacity="0.85" />
          ))}
          <circle cx={g.start[0]} cy={g.start[1]} r="4.6" fill="none" stroke={g.color} strokeWidth="1.8">
            {!reduced && (
              <>
                <animate attributeName="cx" values={`${g.start[0]};${g.c[0]};${g.c[0]};${g.start[0]}`} keyTimes="0;0.4;0.85;1" dur="5s" repeatCount="indefinite" />
                <animate attributeName="cy" values={`${g.start[1]};${g.c[1]};${g.c[1]};${g.start[1]}`} keyTimes="0;0.4;0.85;1" dur="5s" repeatCount="indefinite" />
              </>
            )}
          </circle>
        </g>
      ))}
    </Frame>
  );
}

/** Deep Learning: gradient descent - a ball rolls down the loss curve to the minimum. */
export function GradientDescentAnimation() {
  const reduced = usePrefersReducedMotion();
  const path = "M10 14 Q60 98 110 14";
  return (
    <Frame label="Gradient descent: a point rolling down the loss curve">
      <path d={path} fill="none" stroke={STROKE} strokeWidth="1.6" />
      <circle cx="60" cy="53" r="2" fill={STROKE} fillOpacity="0.5" />
      <circle r="5" fill={ACCENT} cx={reduced ? 60 : 0} cy={reduced ? 53 : 0}>
        {!reduced && (
          <animateMotion dur="4s" repeatCount="indefinite" path={path} keyPoints="0;0.5;0.5;0" keyTimes="0;0.55;0.9;1" calcMode="spline" keySplines="0.4 0 0.8 1;0 0 1 1;0 0 1 1" />
        )}
      </circle>
      <text x="60" y="76" textAnchor="middle" fontSize="7" fill="#94a3b8" fontFamily="system-ui, sans-serif">minimise loss</text>
    </Frame>
  );
}

/** Deep Learning: a single neuron (perceptron) - inputs are weighted, summed and activated. */
export function PerceptronAnimation() {
  const reduced = usePrefersReducedMotion();
  const inputs = [18, 40, 62];
  return (
    <Frame label="A single neuron receiving weighted inputs">
      {inputs.map((y, i) => (
        <g key={y}>
          <line x1="16" y1={y} x2="72" y2="40" stroke={STROKE} strokeOpacity="0.45" strokeWidth={1 + i * 0.7} />
          <circle cx="16" cy={y} r="4" fill="#818cf8" />
          {!reduced && (
            <circle r="2.4" fill={ACCENT}>
              <animateMotion dur="2s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={`M16 ${y} L72 40`} />
            </circle>
          )}
        </g>
      ))}
      <circle cx="76" cy="40" r="9" fill="#6366f1" fillOpacity="0.35" stroke={ACCENT} strokeWidth="1.6">
        {!reduced && <animate attributeName="r" values="8;11;8" dur="2s" repeatCount="indefinite" />}
      </circle>
      <line x1="86" y1="40" x2="108" y2="40" stroke={ACCENT} strokeWidth="1.6" />
      <text x="76" y="43" textAnchor="middle" fontSize="8" fill="#e2e8f0" fontFamily="system-ui, sans-serif">Σ</text>
    </Frame>
  );
}
