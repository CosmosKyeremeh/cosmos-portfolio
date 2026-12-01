import "server-only";
import { z } from "zod";

const shortText = z.string().trim().min(1).max(160);
const text = z.string().trim().min(1).max(12000);
export const keySchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(100);
export const publicationSchema = z.enum(["draft", "published"]);
const link = z.string().max(2048).url().refine((value) => {
  const url = new URL(value);
  return url.protocol === "https:" && !url.username && !url.password;
}, "Use an HTTPS link without embedded credentials.");
const optionalText = z.string().trim().max(300).optional();

export function isAllowedMediaUrl(value: string) {
  if (/^\/[a-zA-Z0-9/_\-.]+$/.test(value) && !value.startsWith("//") && !value.includes("..")) return true;
  try {
    const url = new URL(value);
    const hosts = (process.env.MEDIA_ALLOWED_HOSTS || "").split(",").map((host) => host.trim()).filter(Boolean);
    return url.protocol === "https:" && !url.username && !url.password && !url.port && hosts.includes(url.hostname);
  } catch { return false; }
}

const mediaUrl = z.string().max(2048).refine(isAllowedMediaUrl, "Use a local asset path or an approved HTTPS media host.");
export const mediaSchema = z.object({
  src: mediaUrl,
  alt: z.string().trim().min(1).max(500),
  width: z.number().int().min(1).max(16000),
  height: z.number().int().min(1).max(16000),
  caption: z.string().trim().max(1000).optional(),
}).strict();

export const projectSchema = z.object({
  slug: keySchema, title: shortText, summary: z.string().trim().min(1).max(1000),
  category: shortText, technologies: z.array(shortText).max(30),
  featured: z.boolean(), order: z.number().int().min(0).max(10000), publication: publicationSchema,
  status: optionalText, role: optionalText, year: optionalText,
  cover: mediaSchema.optional(), gallery: z.array(mediaSchema).max(30),
  liveUrl: link.optional(), githubUrl: link.optional(),
  caseStudy: z.array(z.object({
    id: keySchema, title: shortText, paragraphs: z.array(text).max(30), items: z.array(text).max(50).optional(),
  }).strict()).max(30),
  caseStudyStatus: z.enum(["complete", "overview"]),
}).strict().superRefine((project, context) => {
  if (new Set(project.caseStudy.map((section) => section.id)).size !== project.caseStudy.length) {
    context.addIssue({ code: "custom", path: ["caseStudy"], message: "Section IDs must be unique." });
  }
});

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), level: z.union([z.literal(2), z.literal(3)]), id: keySchema, text: shortText }).strict(),
  z.object({ type: z.literal("paragraph"), text }).strict(),
  z.object({ type: z.literal("list"), items: z.array(text).min(1).max(100), ordered: z.boolean().optional() }).strict(),
  z.object({ type: z.literal("code"), code: z.string().min(1).max(30000), language: optionalText, caption: optionalText }).strict(),
  z.object({ type: z.literal("image"), media: mediaSchema }).strict(),
]);

export const articleSchema = z.object({
  slug: keySchema, title: shortText, summary: z.string().trim().min(1).max(1000),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Use a real calendar date in YYYY-MM-DD format."),
  tags: z.array(shortText).max(20), body: z.array(blockSchema).max(300), publication: publicationSchema,
}).strict().superRefine((article, context) => {
  const ids = article.body.filter((block) => block.type === "heading").map((block) => block.id);
  if (new Set(ids).size !== ids.length) context.addIssue({ code: "custom", path: ["body"], message: "Heading IDs must be unique." });
  if (article.publication === "published" && !article.body.length) {
    context.addIssue({ code: "custom", path: ["body"], message: "Published writing needs real article content." });
  }
});

export const profileSchema = z.object({
  name: shortText, shortName: shortText, role: shortText, description: text,
  email: z.string().email().max(254), location: shortText, github: link, linkedin: link, cv: mediaUrl,
  cvUpdateNote: optionalText,
  education: z.object({ institution: shortText, abbreviation: shortText, programme: shortText, level: shortText }).strict(),
  currentFocus: z.array(text).max(20),
}).strict();

export const journeySchema = z.object({
  id: keySchema, title: shortText, category: z.enum(["education", "project"]), summary: text,
  href: z.string().max(2048).refine((value) => /^\/(?!\/)[a-z0-9/-]*$/.test(value) || link.safeParse(value).success, "Use a local page path or HTTPS link.").optional(),
  label: optionalText,
}).strict();

export const mediaRecordSchema = z.object({
  label: shortText, kind: z.enum(["image", "document"]), src: mediaUrl,
  alt: z.string().trim().max(500), width: z.number().int().min(1).max(16000).optional(),
  height: z.number().int().min(1).max(16000).optional(),
}).strict().superRefine((media, context) => {
  if (media.kind === "image" && (!media.alt || !media.width || !media.height)) {
    context.addIssue({ code: "custom", message: "Images need alt text and both dimensions." });
  }
});

export const resourceSchema = z.enum(["projects", "writing", "journey", "profile", "media"]);
export type Resource = z.infer<typeof resourceSchema>;
export const schemas = { projects: projectSchema, writing: articleSchema, journey: journeySchema, profile: profileSchema, media: mediaRecordSchema };
export const saveSchema = z.object({
  key: keySchema, data: z.unknown(), publication: publicationSchema, revision: z.number().int().min(1).nullable(),
}).strict();
export const submissionSchema = z.object({
  name: z.string().trim().min(1).max(120), email: z.string().trim().email().max(254),
  subject: z.string().trim().min(1).max(200), message: z.string().trim().min(10).max(6000),
}).strict();
export type SubmissionInput = z.infer<typeof submissionSchema>;
