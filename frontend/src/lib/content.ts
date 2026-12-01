import { projects } from "@/content/projects";
import { articles } from "@/content/writing";
import type { Article, Project } from "@/types/content";

export function getProjects(): Project[] {
  return projects
    .filter((project) => project.publication === "published")
    .sort((first, second) => first.order - second.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProject(slug: string): Project | undefined {
  return projects.find(
    (project) => project.slug === slug && project.publication === "published",
  );
}

export function getArticles(): Article[] {
  return articles
    .filter((article) => article.publication === "published")
    .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt));
}

export function getArticle(slug: string): Article | undefined {
  return articles.find(
    (article) => article.slug === slug && article.publication === "published",
  );
}
