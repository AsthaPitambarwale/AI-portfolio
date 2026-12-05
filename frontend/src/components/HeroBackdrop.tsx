import type { ComponentType } from "react";
import {
  AttentionAnimation,
  ConvAnimation,
  CycleAnimation,
  GradientDescentAnimation,
  KMeansAnimation,
  PerceptronAnimation,
  RegressionAnimation,
  TypingAnimation,
} from "./animations/MiniAnimations";

/**
 * Scattered, slowly floating ML / DL / NLP / GenAI animations behind the hero text.
 * Purely decorative: aria-hidden, pointer-events-none, hidden on small screens (chips only).
 */
interface Tile {
  x: string;
  y: string;
  w: number;
  label: string;
  Anim: ComponentType;
  rot: number;
  dur: number;
  delay: number;
  className?: string;
}

const TILES: Tile[] = [
  { x: "3%", y: "7%", w: 150, label: "ML · Regression", Anim: RegressionAnimation, rot: -4, dur: 7, delay: 0 },
  { x: "73%", y: "5%", w: 160, label: "ML · K-Means", Anim: KMeansAnimation, rot: 3, dur: 8, delay: 1.2 },
  { x: "1%", y: "42%", w: 140, label: "DL · CNN", Anim: ConvAnimation, rot: 3, dur: 9, delay: 0.6 },
  { x: "80%", y: "40%", w: 150, label: "NLP · Attention", Anim: AttentionAnimation, rot: -3, dur: 7.5, delay: 2 },
  { x: "6%", y: "74%", w: 140, label: "DL · Gradient descent", Anim: GradientDescentAnimation, rot: 4, dur: 8.5, delay: 1 },
  { x: "73%", y: "72%", w: 150, label: "GenAI · LLM", Anim: TypingAnimation, rot: -4, dur: 9, delay: 0.3 },
  { x: "27%", y: "12%", w: 112, label: "DL · Neuron", Anim: PerceptronAnimation, rot: 2, dur: 6.5, delay: 1.7, className: "hidden xl:block" },
  { x: "46%", y: "88%", w: 118, label: "MLOps", Anim: CycleAnimation, rot: -2, dur: 7, delay: 0.9, className: "hidden xl:block" },
];

// small floating "formula / keyword" chips scattered around
const CHIPS: { t: string; x: string; y: string; delay: number; rot: number }[] = [
  { t: "y = wx + b", x: "22%", y: "20%", delay: 0.2, rot: -6 },
  { t: "softmax(z)", x: "68%", y: "22%", delay: 1.4, rot: 5 },
  { t: "∇ loss", x: "17%", y: "58%", delay: 2.1, rot: 4 },
  { t: "ReLU", x: "85%", y: "60%", delay: 0.8, rot: -5 },
  { t: "k = 3", x: "34%", y: "92%", delay: 1.1, rot: 3 },
  { t: "BERT", x: "60%", y: "92%", delay: 2.6, rot: -3 },
  { t: "RAG", x: "90%", y: "20%", delay: 0.5, rot: 6 },
  { t: "LSTM", x: "12%", y: "30%", delay: 1.8, rot: -4 },
  { t: "tokens → embeddings", x: "58%", y: "8%", delay: 2.4, rot: 2 },
  { t: "F1 = 2PR/(P+R)", x: "40%", y: "96%", delay: 0.4, rot: -2 },
];

// tiny twinkling dots, deterministic so there is no layout jump between renders
const DOTS = Array.from({ length: 26 }, (_, i) => ({
  x: `${(i * 37 + 11) % 97}%`,
  y: `${(i * 53 + 7) % 95}%`,
  s: 2 + (i % 3),
  d: 2 + (i % 5) * 0.6,
}));

export function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* the filter in index.css (light mode) only touches this inner layer, not the vignette below */}
      <div className="hero-backdrop absolute inset-0">
      {/* neural-ish dots */}
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-indigo-400/40 animate-pulse"
          style={{ left: d.x, top: d.y, width: d.s, height: d.s, animationDuration: `${d.d}s` }}
        />
      ))}

      {/* keyword chips */}
      {CHIPS.map((c) => (
        <span
          key={c.t}
          className="animate-float-slow absolute hidden md:block font-mono text-[10px] sm:text-xs px-2.5 py-1 rounded-md border border-indigo-500/20 bg-indigo-500/5 text-indigo-300/70"
          style={{ left: c.x, top: c.y, ["--r" as string]: `${c.rot}deg`, ["--delay" as string]: `${c.delay}s`, ["--d" as string]: "8s" }}
        >
          {c.t}
        </span>
      ))}

      {/* animation tiles */}
      {TILES.map(({ x, y, w, label, Anim, rot, dur, delay, className }) => (
        <div
          key={label}
          className={`animate-float-slow absolute hidden md:block rounded-2xl border border-indigo-500/20 bg-slate-900/50 backdrop-blur-sm p-2 opacity-75 ${className ?? ""}`}
          style={{ left: x, top: y, width: w, ["--r" as string]: `${rot}deg`, ["--d" as string]: `${dur}s`, ["--delay" as string]: `${delay}s` }}
        >
          <div className="aspect-[3/2]">
            <Anim />
          </div>
          <p className="mt-1 text-[9px] uppercase tracking-widest text-indigo-300/80 text-center">{label}</p>
        </div>
      ))}

      </div>

      {/* soft vignette keeps the centred text readable over the animations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-slate-950)_0%,transparent_58%)] opacity-80" />
    </div>
  );
}
