import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { profile as localProfile } from "@/content/profile";
import { journey as localJourney } from "@/content/journey";
import {
  getProjects as getLocalProjects,
  getProject as getLocalProject,
  getArticles as getLocalArticles,
  getArticle as getLocalArticle,
} from "@/lib/content";
import type { Article, JourneyEntry, Profile, Project } from "@/types/content";

export function getContentSource(): "local" | "mongodb" {
  const source = process.env.CONTENT_SOURCE ?? "local";
  if (source !== "local" && source !== "mongodb") {
    throw new Error('CONTENT_SOURCE must be "local" or "mongodb".');
  }
  return source;
}

// Request-time database work is deliberately absent from the default local path.
// Do not call this helper from generateStaticParams: use getContentSource first.
const getStore = cache(async () => {
  await connection();
  return import("@/lib/server/content-store");
});

export const getProjects = cache(async (): Promise<Project[]> => {
  if (getContentSource() === "local") return getLocalProjects();
  const store = await getStore();
  return store.getPublishedProjects();
});

export const getFeaturedProjects = cache(async (): Promise<Project[]> => {
  return (await getProjects()).filter((project) => project.featured);
});

export const getProject = cache(async (slug: string): Promise<Project | undefined> => {
  if (getContentSource() === "local") return getLocalProject(slug);
  const store = await getStore();
  return store.getPublishedProject(slug);
});

export const getArticles = cache(async (): Promise<Article[]> => {
  if (getContentSource() === "local") return getLocalArticles();
  const store = await getStore();
  return store.getPublishedArticles();
});

export const getArticle = cache(async (slug: string): Promise<Article | undefined> => {
  if (getContentSource() === "local") return getLocalArticle(slug);
  const store = await getStore();
  return store.getPublishedArticle(slug);
});

export const getProfile = cache(async (): Promise<Profile> => {
  if (getContentSource() === "local") return localProfile;
  const store = await getStore();
  const profile = await store.getStoredProfile();
  if (!profile) {
    throw new Error("MongoDB content mode requires a published profile. Publish the profile record before serving the public site.");
  }
  return profile;
});

export const getJourney = cache(async (): Promise<JourneyEntry[]> => {
  if (getContentSource() === "local") return localJourney;
  const store = await getStore();
  return store.getStoredJourney();
});
