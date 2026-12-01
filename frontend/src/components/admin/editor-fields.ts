import type { Resource } from "@/lib/server/content-schema";

export type Field = { key: string; label: string; type?: "text" | "textarea" | "lines" | "number" | "checkbox" | "date"; optional?: boolean; options?: string[] };
export const labels: Record<Resource, string> = { projects: "Projects", writing: "Writing", journey: "Journey", profile: "Profile", media: "Media" };
export const help: Record<Resource, string> = {
  projects: "Edit the overview below. Use the complete record editor for cover, gallery and case-study sections.",
  writing: "Write article content in the complete record editor using heading, paragraph, list, code and image blocks. Publishing requires a non-empty body.",
  journey: "Maintain verified milestones. Use the record key as the stable entry ID.",
  profile: "Maintain your public profile and CV link. Education details are available in the complete record editor.",
  media: "Register an existing local asset path or approved HTTPS URL. This library stores metadata; it does not upload files or automatically replace references in content.",
};
const title: Field = { key: "title", label: "Title" };
const summary: Field = { key: "summary", label: "Summary", type: "textarea" };
export const fields: Record<Resource, Field[]> = {
  projects: [title, summary, { key: "category", label: "Category" }, { key: "technologies", label: "Technologies (one per line)", type: "lines" }, { key: "featured", label: "Featured project", type: "checkbox" }, { key: "order", label: "Display order", type: "number" }, { key: "caseStudyStatus", label: "Case study status", options: ["overview", "complete"] }, ...["status", "role", "year", "liveUrl", "githubUrl"].map((key) => ({ key, label: key, optional: true }))],
  writing: [title, summary, { key: "publishedAt", label: "Publication date", type: "date" }, { key: "tags", label: "Tags (one per line)", type: "lines" }],
  journey: [title, summary, { key: "category", label: "Category", options: ["education", "project"] }, { key: "label", label: "Label", optional: true }, { key: "href", label: "Link", optional: true }],
  profile: [{ key: "name", label: "Full name" }, { key: "shortName", label: "Short name" }, { key: "role", label: "Role" }, { key: "description", label: "Introduction", type: "textarea" }, ...["email", "location", "github", "linkedin", "cv"].map((key) => ({ key, label: key === "cv" ? "CV asset URL" : key })), { key: "cvUpdateNote", label: "CV update note", optional: true }, { key: "currentFocus", label: "Current focus (one per line)", type: "lines" }],
  media: [{ key: "label", label: "Library label" }, { key: "kind", label: "Asset type", options: ["image", "document"] }, { key: "src", label: "Asset URL" }, { key: "alt", label: "Alternative text" }, { key: "width", label: "Width in pixels", type: "number", optional: true }, { key: "height", label: "Height in pixels", type: "number", optional: true }],
};

export function newRecord(resource: Resource): Record<string, unknown> {
  const records: Record<Resource, Record<string, unknown>> = {
    projects: { slug: "new-project", title: "", summary: "", category: "", technologies: [], featured: false, order: 0, publication: "draft", gallery: [], caseStudy: [], caseStudyStatus: "overview" },
    writing: { slug: "new-article", title: "", summary: "", publishedAt: new Date().toISOString().slice(0, 10), tags: [], body: [], publication: "draft" },
    journey: { id: "new-milestone", title: "", category: "education", summary: "" },
    profile: { name: "", shortName: "", role: "", description: "", email: "", location: "", github: "", linkedin: "", cv: "/cv.pdf", education: { institution: "", abbreviation: "", programme: "", level: "" }, currentFocus: [] },
    media: { label: "", kind: "image", src: "", alt: "", width: 1200, height: 800 },
  };
  return records[resource];
}
