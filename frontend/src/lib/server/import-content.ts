import "server-only";
import { MongoServerError } from "mongodb";
import { projects } from "@/content/projects";
import { articles } from "@/content/writing";
import { journey } from "@/content/journey";
import { profile } from "@/content/profile";
import { requireOwner } from "./auth";
import { AdminError } from "./config";
import { getDatabase } from "./database";
import { schemas, type Resource } from "./content-schema";
import type { StoredContent } from "./content-store";

export async function importLocalContent(requestHeaders: Headers) {
  await requireOwner(requestHeaders);
  const records: Array<{ resource: Resource; key: string; data: unknown; publication: "draft" | "published" }> = [
    ...projects.map((data) => ({ resource: "projects" as const, key: data.slug, data, publication: data.publication })),
    ...articles.map((data) => ({ resource: "writing" as const, key: data.slug, data, publication: data.publication })),
    ...journey.map((data) => ({ resource: "journey" as const, key: data.id, data, publication: "published" as const })),
    { resource: "profile", key: "profile", data: profile, publication: "published" },
    { resource: "media", key: "profile-cv", data: { label: "Profile CV", kind: "document", src: profile.cv, alt: "" }, publication: "published" },
  ];
  for (const project of projects) {
    const media = [...(project.cover ? [{ suffix: "cover", media: project.cover }] : []), ...project.gallery.map((item, index) => ({ suffix: `gallery-${index + 1}`, media: item }))];
    for (const item of media) {
      records.push({ resource: "media", key: `${project.slug}-${item.suffix}`, publication: project.publication,
        data: { label: `${project.title} ${item.suffix}`, kind: "image", src: item.media.src, alt: item.media.alt, width: item.media.width, height: item.media.height } });
    }
  }
  // Validate the whole import before writing. Existing records are never overwritten.
  const validated = records.map((record) => ({ ...record, data: schemas[record.resource].parse(record.data) }));
  const collection = getDatabase().collection<StoredContent>("portfolio_content");
  let inserted = 0;
  let skipped = 0;
  for (const record of validated) {
    try {
      await collection.insertOne({ ...record, _id: `${record.resource}:${record.key}`, revision: 1, updatedAt: new Date().toISOString() });
      inserted += 1;
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) skipped += 1;
      else throw new AdminError("Import stopped before completion. Some records may have been created. Retry safely; existing records will be skipped.", 503);
    }
  }
  return { inserted, skipped };
}
