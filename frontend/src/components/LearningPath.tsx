
import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Spotlight } from "./Spotlight";
import { GraduationCap } from "lucide-react";
import {
  COURSE,
  learningModules,
  type LearningModule,
} from "../data/learning";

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
  <section
    id="learning"
    className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300"
  >
    <div className="max-w-6xl mx-auto">

      {/* Section heading */}
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.3em] uppercase text-indigo-600 dark:text-indigo-400 mb-3">
          Currently learning
        </p>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs mb-5">
          <GraduationCap className="w-4 h-4" />
          {COURSE.status}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
            {COURSE.name}
          </span>
        </h2>

        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
          {COURSE.summary}
        </p>
      </div>

      {/* Learning module cards */}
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
              className="h-full"
            >
              <Spotlight
                className="group h-full
                  bg-white dark:bg-slate-950/70
                  backdrop-blur-lg
                  rounded-2xl
                  border border-slate-200 dark:border-slate-800
                  hover:border-indigo-400 dark:hover:border-indigo-500/50
                  hover:-translate-y-1
                  hover:shadow-xl
                  dark:hover:shadow-2xl
                  transition-all duration-300
                  p-5 flex flex-col"
              >
                {/* Animation preview - intentionally dark in both themes */}
                <div className="h-28 rounded-xl bg-[#0b1020] border border-indigo-500/20 mb-4 p-2 overflow-hidden">
                  <Anim />
                </div>

                {/* Module title */}
                <h3 className="font-semibold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {m.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 mb-4 leading-relaxed">
                  {m.blurb}
                </p>

                {/* Topics */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {m.topics.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full
                        bg-indigo-50 dark:bg-indigo-500/10
                        text-indigo-700 dark:text-indigo-300
                        border border-indigo-200 dark:border-indigo-500/20"
                    >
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
