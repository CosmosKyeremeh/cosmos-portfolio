export type Publication = "published" | "draft";

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudySection = {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  technologies: string[];
  featured: boolean;
  order: number;
  publication: Publication;
  status?: string;
  role?: string;
  year?: string;
  cover?: Media;
  gallery: Media[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: CaseStudySection[];
  caseStudyStatus: "complete" | "overview";
};

export type ContentBlock =
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; code: string; language?: string; caption?: string }
  | { type: "image"; media: Media };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  tags: string[];
  body: ContentBlock[];
  publication: Publication;
};

export type Profile = {
  name: string;
  shortName: string;
  role: string;
  description: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  cv: string;
  cvUpdateNote?: string;
  education: {
    institution: string;
    abbreviation: string;
    programme: string;
    level: string;
  };
  currentFocus: string[];
};

export type JourneyEntry = {
  id: string;
  title: string;
  category: "education" | "project";
  summary: string;
  href?: string;
  label?: string;
};
