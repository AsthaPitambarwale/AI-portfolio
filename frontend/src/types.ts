export type Category = "AI/ML" | "Full Stack" | "Frontend" | "Backend";

export interface Project {
  id: string;
  title: string;
  description?: string;
  image: string;
  tags: string[];
  demoLink: string;
  codeLink: string;
  categories: Category[];
  source: "curated" | "form" | "github";
  featured?: boolean;
  updatedAt?: string;
}
