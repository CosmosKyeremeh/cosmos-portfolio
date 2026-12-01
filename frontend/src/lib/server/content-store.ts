import "server-only";
import { randomUUID } from "node:crypto";
import { MongoServerError } from "mongodb";
import type { Article, JourneyEntry, Profile, Project } from "@/types/content";
import { getDatabase } from "./database";
import { AdminError } from "./config";
import { requireOwner } from "./auth";
import { articleSchema, journeySchema, profileSchema, projectSchema, schemas, submissionSchema, type Resource, type SubmissionInput } from "./content-schema";

export type StoredContent = {
  _id: string; resource: Resource; key: string; data: unknown;
  publication: "draft" | "published"; revision: number; updatedAt: string;
};
export type StoredSubmission = SubmissionInput & {
  _id: string; createdAt: string; status: "unread" | "read" | "replied";
};
const content = () => getDatabase().collection<StoredContent>("portfolio_content");

export async function listContent(resource: Resource, requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  return content().find({ resource }).sort({ updatedAt: -1 }).limit(500).toArray();
}

export async function saveContent(input: {
  resource: Resource; key: string; data: unknown; publication: "draft" | "published"; revision: number | null;
}, requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  const data = schemas[input.resource].parse(input.data);
  if (("slug" in data && data.slug !== input.key) || ("id" in data && data.id !== input.key) || (input.resource === "profile" && input.key !== "profile")) {
    throw new AdminError("The record key must match its slug or ID. The profile key is profile.");
  }
  if ("publication" in data && data.publication !== input.publication) throw new AdminError("Publication status must match the record.");
  const record: StoredContent = {
    _id: `${input.resource}:${input.key}`, resource: input.resource, key: input.key, data,
    publication: input.publication, revision: (input.revision ?? 0) + 1, updatedAt: new Date().toISOString(),
  };
  if (input.revision === null) {
    try { await content().insertOne(record); }
    catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) throw new AdminError("This key already exists. Open it before editing.", 409);
      throw error;
    }
  } else {
    // Keep the only public profile available. The publication condition belongs
    // in the atomic write filter so concurrent editors cannot unpublish it.
    const protectsProfile = input.resource === "profile" && input.publication === "draft";
    const result = await content().replaceOne({
      _id: record._id, revision: input.revision,
      ...(protectsProfile ? { publication: "draft" as const } : {}),
    }, record);
    if (!result.matchedCount && protectsProfile) throw new AdminError("A published profile must remain published. Reload the current record before saving.", 409);
    if (!result.matchedCount) throw new AdminError("This record changed or was removed. Reload it before saving.", 409);
  }
  return record;
}

export async function deleteContent(resource: Resource, key: string, revision: number, requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  const result = await content().deleteOne({
    _id: `${resource}:${key}`, revision,
    ...(resource === "profile" ? { publication: "draft" as const } : {}),
  });
  if (!result.deletedCount && resource === "profile") throw new AdminError("A published profile cannot be deleted. Reload the current record before editing.", 409);
  if (!result.deletedCount) throw new AdminError("This record changed or was removed. Reload it before deleting.", 409);
}

async function published(resource: Resource) {
  return content().find({ resource, publication: "published" }).limit(1000).toArray();
}

// These readers never silently substitute local content after a database failure.
// Call them only when the application's explicit content-source mode is MongoDB.
export async function getPublishedProjects(): Promise<Project[]> {
  return (await published("projects")).map((record) => projectSchema.parse(record.data)).sort((a, b) => a.order - b.order);
}
export async function getPublishedProject(slug: string): Promise<Project | undefined> {
  const record = await content().findOne({ _id: `projects:${slug}`, publication: "published" });
  return record ? projectSchema.parse(record.data) : undefined;
}
export async function getPublishedArticles(): Promise<Article[]> {
  return (await published("writing")).map((record) => articleSchema.parse(record.data)).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  const record = await content().findOne({ _id: `writing:${slug}`, publication: "published" });
  return record ? articleSchema.parse(record.data) : undefined;
}
export async function getStoredProfile(): Promise<Profile | undefined> {
  const record = await content().findOne({ _id: "profile:profile", publication: "published" });
  return record ? profileSchema.parse(record.data) : undefined;
}
export async function getStoredJourney(): Promise<JourneyEntry[]> {
  return (await published("journey")).map((record) => journeySchema.parse(record.data));
}

export async function createContactSubmission(input: SubmissionInput) {
  const record: StoredSubmission = { ...submissionSchema.parse(input), _id: randomUUID(), createdAt: new Date().toISOString(), status: "unread" };
  await getDatabase().collection<StoredSubmission>("portfolio_submissions").insertOne(record);
  return record._id;
}
export async function listSubmissions(requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  return getDatabase().collection<StoredSubmission>("portfolio_submissions").find().sort({ createdAt: -1 }).limit(200).toArray();
}
export async function updateSubmission(id: string, status: StoredSubmission["status"], requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  const result = await getDatabase().collection<StoredSubmission>("portfolio_submissions").updateOne({ _id: id }, { $set: { status } });
  if (!result.matchedCount) throw new AdminError("Submission not found.", 404);
}
export async function deleteSubmission(id: string, requestHeaders?: Headers) {
  await requireOwner(requestHeaders);
  const result = await getDatabase().collection<StoredSubmission>("portfolio_submissions").deleteOne({ _id: id });
  if (!result.deletedCount) throw new AdminError("Submission not found.", 404);
}
