import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Spotlight } from "./Spotlight";
import { GraduationCap } from "lucide-react";
import { COURSE, learningModules, type LearningModule } from "../data/learning";
import {
  AttentionAnimation,
  ConvAnimation,
  CycleAnimation,
  DataAnimation,
  RegressionAnimation,
  TypingAnimation,
} from "./animations/MiniAnimations";

const animations: Record<LearningModule["anim"], ComponentType> = {
  data: DataAnimation,
  ml: RegressionAnimation,
  dl: ConvAnimation,
  nlp: AttentionAnimation,
  genai: TypingAnimation,
  mlops: CycleAnimation,
};

export const LearningPath = () => (
  <section id="learning" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.3em] uppercase text-indigo-400 mb-3">Currently learning</p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs mb-5">
          <GraduationCap className="w-4 h-4" />
          {COURSE.status}
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
            {COURSE.name}
          </span>
        </h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">{COURSE.summary}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {learningModules.map((m, i) => {
          const Anim = animations[m.anim];
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            >
              <Spotlight className="group h-full bg-slate-950/70 backdrop-blur-lg rounded-2xl border border-slate-800 hover:border-indigo-500/50 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 p-5 flex flex-col">
              {/* fixed dark "screen" so the SVG colours work in both themes */}
              <div className="h-28 rounded-xl bg-[#0b1020] border border-indigo-500/20 mb-4 p-2">
                <Anim />
              </div>
              <h3 className="font-semibold text-lg group-hover:text-indigo-400 transition-colors">{m.title}</h3>
              <p className="text-slate-400 text-sm mt-1 mb-4 leading-relaxed">{m.blurb}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {m.topics.map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {t}
                  </span>
                ))}
              </div>
              </Spotlight>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
