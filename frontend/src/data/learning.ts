/**
 * C-DAC AI/ML course - edit freely to match your actual syllabus / progress.
 * `anim` picks the small animated SVG shown on each card.
 */
export interface LearningModule {
  title: string;
  blurb: string;
  topics: string[];
  anim: "data" | "ml" | "dl" | "nlp" | "genai" | "mlops";
}

export const COURSE = {
  name: "C-DAC · Artificial Intelligence & Machine Learning",
  status: "Currently learning",
  summary:
    "Hands-on training that takes me from Python and statistics all the way to deep learning, LLMs and deploying models as real products.",
};

export const learningModules: LearningModule[] = [
  {
    title: "Python & Data Science",
    blurb: "Clean, explore and visualise data before any model is trained.",
    topics: ["Python", "NumPy", "Pandas", "Matplotlib", "Statistics"],
    anim: "data",
  },
  {
    title: "Machine Learning",
    blurb: "Supervised and unsupervised models, evaluation and feature engineering.",
    topics: ["Regression", "Classification", "Clustering", "scikit-learn"],
    anim: "ml",
  },
  {
    title: "Deep Learning",
    blurb: "Neural networks, CNNs for images and RNNs for sequences.",
    topics: ["Neural Networks", "CNN", "TensorFlow", "PyTorch"],
    anim: "dl",
  },
  {
    title: "NLP & Transformers",
    blurb: "How machines read text: embeddings, attention and transformer models.",
    topics: ["Tokenization", "Embeddings", "Attention", "Hugging Face"],
    anim: "nlp",
  },
  {
    title: "Generative AI & RAG",
    blurb: "Building LLM apps: prompting, retrieval, vector search and agents.",
    topics: ["LLMs", "Prompt Engineering", "RAG", "Vector DB", "LangChain"],
    anim: "genai",
  },
  {
    title: "MLOps & Deployment",
    blurb: "Packaging models as APIs and keeping them healthy in production.",
    topics: ["FastAPI", "Docker", "Git", "Model Serving"],
    anim: "mlops",
  },
];
