import type { MetadataRoute } from "next";
import { getProjects, getArticles } from "@/lib/public-content";
import { siteUrl, navigation } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([getProjects(), getArticles()]);
  return [...navigation.map(link => link.href), "/resume", ...projects.map(project => `/work/${project.slug}`), ...articles.map(article => `/writing/${article.slug}`)].map(path => ({ url: new URL(path, siteUrl).href }));
}
