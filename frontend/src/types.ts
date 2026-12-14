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
  /** Marked "important" by you in /#admin: gets a ★ tag, a glow and is shown first. */
  important?: boolean;
  updatedAt?: string;
  /** GitHub repos only: true when it should be shown without admin approval (featured repo / topic "portfolio") */
  autoShow?: boolean;
}
