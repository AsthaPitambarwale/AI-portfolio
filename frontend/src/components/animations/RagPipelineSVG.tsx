import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

/**
 * Animated RAG (Retrieval Augmented Generation) pipeline from the GenAI module -
 * the same flow that powers the chatbot on this site.
 */
const STAGES = [
  { label: "Your question", sub: "natural language" },
  { label: "Embedding", sub: "text → vector" },
  { label: "Vector search", sub: "find relevant chunks" },
  { label: "LLM", sub: "prompt + context" },
  { label: "Grounded answer", sub: "no hallucination" },
];
const W = 200;
const H = 46;
const X = 140;
const GAP = 76;
const Y0 = 22;
const CYCLE = 6; // seconds for a full pass
const STEP = 1.2;

export function RagPipelineSVG({ className = "" }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <svg
      viewBox="0 0 480 400"
      className={className}
      role="img"
      aria-label="Animated RAG pipeline: question, embedding, vector search, LLM, grounded answer"
    >
      <defs>
        <linearGradient id="rag-box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* resume docs feeding the vector store */}
      <g transform={`translate(30 ${Y0 + GAP * 2 + 2})`}>
        <rect x="0" y="0" width="60" height="42" rx="6" fill="#0f172a" stroke="#6366f1" strokeOpacity="0.6" strokeDasharray="4 3" />
        <text x="30" y="19" textAnchor="middle" fontSize="10" fill="#a5b4fc" fontFamily="system-ui, sans-serif">Resume</text>
        <text x="30" y="32" textAnchor="middle" fontSize="10" fill="#a5b4fc" fontFamily="system-ui, sans-serif">+ Projects</text>
      </g>
      <line x1="90" y1={Y0 + GAP * 2 + 23} x2={X} y2={Y0 + GAP * 2 + 23} stroke="#6366f1" strokeOpacity="0.5" strokeDasharray="4 3" />

      {STAGES.map((s, i) => {
        const y = Y0 + i * GAP;
        const begin = `${i * STEP}s`;
        return (
          <g key={s.label}>
            <rect x={X} y={y} width={W} height={H} rx="12" fill="url(#rag-box)" stroke="#a855f7" strokeWidth="1.6" strokeOpacity={reduced ? 0.8 : 0.35}>
              {!reduced && (
                <animate attributeName="stroke-opacity" values="0.35;1;0.35;0.35" keyTimes="0;0.1;0.22;1" dur={`${CYCLE}s`} begin={begin} repeatCount="indefinite" />
              )}
            </rect>
            <text x={X + W / 2} y={y + 19} textAnchor="middle" fontSize="14" fontWeight="600" fill="#e2e8f0" fontFamily="system-ui, sans-serif">
              {s.label}
            </text>
            <text x={X + W / 2} y={y + 35} textAnchor="middle" fontSize="10.5" fill="#94a3b8" fontFamily="system-ui, sans-serif">
              {s.sub}
            </text>

            {i < STAGES.length - 1 && (
              <>
                <line x1={X + W / 2} y1={y + H} x2={X + W / 2} y2={y + GAP} stroke="#6366f1" strokeOpacity="0.45" strokeWidth="1.5" />
                <polygon points={`${X + W / 2 - 5},${y + GAP - 8} ${X + W / 2 + 5},${y + GAP - 8} ${X + W / 2},${y + GAP - 1}`} fill="#6366f1" fillOpacity="0.7" />
                {!reduced && (
                  <circle r="4" fill="#f0abfc" opacity="0">
                    <animateMotion
                      dur={`${CYCLE}s`}
                      begin={begin}
                      repeatCount="indefinite"
                      path={`M${X + W / 2} ${y + H} L${X + W / 2} ${y + GAP}`}
                      keyPoints="0;1;1"
                      keyTimes="0;0.2;1"
                      calcMode="linear"
                    />
                    <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.19;0.2;1" dur={`${CYCLE}s`} begin={begin} repeatCount="indefinite" />
                  </circle>
                )}
              </>
            )}
          </g>
        );
      })}

      {/* LLM sparkle */}
      {!reduced && (
        <g transform={`translate(${X + W + 18} ${Y0 + GAP * 3 + 23})`}>
          <path d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z" fill="#f0abfc">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
          </path>
        </g>
      )}
    </svg>
  );
}
