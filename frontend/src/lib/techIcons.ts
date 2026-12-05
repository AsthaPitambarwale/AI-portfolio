import type { ComponentType, CSSProperties } from "react";
import { Bot, Brain, Sparkles } from "lucide-react";
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss, SiJavascript, SiPhp, SiMysql,
  SiDjango, SiNextdotjs, SiLaravel, SiChartdotjs, SiHtml5, SiTypescript, SiFirebase,
  SiBootstrap, SiPython, SiFlask, SiFastapi, SiTensorflow, SiPytorch, SiScikitlearn, SiNumpy,
  SiPandas, SiJupyter, SiHuggingface, SiOpencv, SiKeras, SiDocker, SiPostgresql, SiSqlite,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";

export type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

export const techIcons: Record<string, IconComponent> = {
  React: SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  Typescript: SiTypescript,
  TailwindCSS: SiTailwindcss,
  JavaScript: SiJavascript,
  PHP: SiPhp,
  MySQL: SiMysql,
  Django: SiDjango,
  "Next.js": SiNextdotjs,
  Laravel: SiLaravel,
  "Chart.js": SiChartdotjs,
  HTML: SiHtml5,
  CSS: FaCss3Alt,
  Firebase: SiFirebase,
  Bootstrap: SiBootstrap,
  Python: SiPython,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  TensorFlow: SiTensorflow,
  PyTorch: SiPytorch,
  "scikit-learn": SiScikitlearn,
  NumPy: SiNumpy,
  Pandas: SiPandas,
  Jupyter: SiJupyter,
  "Hugging Face": SiHuggingface,
  OpenCV: SiOpencv,
  Keras: SiKeras,
  Docker: SiDocker,
  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  "better-Sqlite3": SiSqlite,
  // generic icons for things without a brand logo
  OpenRouter: Bot,
  "OpenAI API": Sparkles,
  LLM: Sparkles,
  LangChain: Brain,
};

// Different spellings that should map to the same icon
const aliases: Record<string, string> = {
  "tailwind css": "TailwindCSS",
  tailwindcss: "TailwindCSS",
  tailwind: "TailwindCSS",
  typescript: "Typescript",
  "node.js": "Node.js",
  nodejs: "Node.js",
  node: "Node.js",
  express: "Express.js",
  expressjs: "Express.js",
  reactjs: "React",
  "react.js": "React",
  nextjs: "Next.js",
  html5: "HTML",
  html: "HTML",
  css3: "CSS",
  css: "CSS",
  js: "JavaScript",
  javascript: "JavaScript",
  python: "Python",
  scikitlearn: "scikit-learn",
  sklearn: "scikit-learn",
  "scikit-learn": "scikit-learn",
  tensorflow: "TensorFlow",
  pytorch: "PyTorch",
  numpy: "NumPy",
  pandas: "Pandas",
  jupyter: "Jupyter",
  "jupyter notebook": "Jupyter",
  huggingface: "Hugging Face",
  "hugging-face": "Hugging Face",
  transformers: "Hugging Face",
  opencv: "OpenCV",
  keras: "Keras",
  fastapi: "FastAPI",
  flask: "Flask",
  django: "Django",
  docker: "Docker",
  mongodb: "MongoDB",
  mysql: "MySQL",
  postgresql: "PostgreSQL",
  postgres: "PostgreSQL",
  sqlite: "SQLite",
  firebase: "Firebase",
  bootstrap: "Bootstrap",
  laravel: "Laravel",
  php: "PHP",
  openai: "OpenAI API",
  llm: "LLM",
  langchain: "LangChain",
  openrouter: "OpenRouter",
};

export function iconForTag(tag: string): IconComponent | undefined {
  return techIcons[tag] ?? techIcons[aliases[tag.toLowerCase()] ?? ""];
}

export function canonicalTag(tag: string): string {
  return aliases[tag.toLowerCase()] ?? tag;
}
