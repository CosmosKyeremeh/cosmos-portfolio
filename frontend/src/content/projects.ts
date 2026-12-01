import type { Media, Project } from "@/types/content";

const printlyCover: Media = {
  src: "/projects/printly-desktop.png",
  alt: "Printly's desktop landing page introducing assignment uploads and campus print queues",
  width: 1440,
  height: 1000,
  caption: "The live Printly landing page. Account and printing workflows are not shown in this capture.",
};

const localBorgaCover: Media = {
  src: "/projects/localBorgaPreview.png",
  alt: "Local Borga catalog showing Ghanaian staples and product ordering controls",
  width: 1920,
  height: 1031,
  caption: "An existing capture of the Local Borga storefront.",
};

const movieBoxCover: Media = {
  src: "/projects/moviebox.png",
  alt: "Movie Box landing page with movie browsing navigation",
  width: 1920,
  height: 1031,
  caption: "An existing capture of the Movie Box landing page.",
};

// Optional fields are intentionally omitted when the repository and supplied
// brief do not establish them. Publication is an editorial state, not a claim
// that a product is deployed or that every planned feature is implemented.
export const projects: Project[] = [
  {
    slug: "printly",
    title: "Printly",
    summary:
      "A university assignment submission and campus printing platform, connecting digital coursework with the practical work of getting it printed.",
    category: "Campus tools",
    technologies: [],
    featured: true,
    order: 1,
    publication: "published",
    cover: printlyCover,
    gallery: [printlyCover, {
      src: "/projects/printly-mobile.png",
      alt: "Printly's mobile landing page with its campus printing introduction and sign-in actions",
      width: 390,
      height: 844,
      caption: "Printly's public introduction on a phone-sized viewport.",
    }],
    liveUrl: "https://printly-ivory.vercel.app",
    caseStudyStatus: "overview",
    caseStudy: [
      {
        id: "overview",
        title: "Coursework, from submission to print",
        paragraphs: [
          "Printly is a full-stack university assignment submission and campus printing platform. It brings two connected parts of campus life into the same product: handing in academic work and arranging printing.",
        ],
      },
      {
        id: "product-focus",
        title: "A practical campus problem",
        paragraphs: [
          "The public landing page describes a shared workflow: students upload assignments, then a class representative organizes the queue and arranges bulk printing. The product connects individual submissions with a task that is often coordinated for a whole class.",
        ],
      },
    ],
  },
  {
    slug: "local-borga",
    title: "Local Borga",
    summary:
      "A Ghanaian-focused commerce platform for local staples and custom milling orders.",
    category: "Commerce",
    technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS"],
    featured: true,
    order: 2,
    publication: "published",
    cover: localBorgaCover,
    gallery: [localBorgaCover],
    liveUrl: "https://local-borga.vercel.app/",
    githubUrl: "https://github.com/CosmosKyeremeh/local-borga",
    caseStudyStatus: "overview",
    caseStudy: [
      {
        id: "overview",
        title: "Commerce with a local context",
        paragraphs: [
          "Local Borga presents Ghanaian staples through an online storefront, with custom milling as part of the product's focus. The existing project materials include a catalog of products such as gari, Hausa koko mix, and corn dough.",
        ],
      },
      {
        id: "technology",
        title: "The technology behind the storefront",
        paragraphs: [
          "The project is listed with Next.js, TypeScript, Tailwind CSS, and Supabase. The linked source is the place to inspect its implementation; a fuller account of the ordering workflow and engineering decisions is still to come.",
        ],
      },
    ],
  },
  {
    slug: "cosmos-portfolio",
    title: "This portfolio",
    summary:
      "A personal space for the products I build, the decisions behind them, and my direction as an engineer.",
    category: "Frontend engineering",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    featured: true,
    order: 3,
    publication: "published",
    role: "Personal project",
    gallery: [
      {
        src: "/projects/basic-porfolio1.png",
        alt: "Historical screenshot of Cosmos's earlier Basic Portfolio About page",
        width: 1920,
        height: 1080,
        caption:
          "An earlier Basic Portfolio, preserved as history. This is a separate version from the Next.js portfolio you are reading.",
      },
    ],
    githubUrl: "https://github.com/CosmosKyeremeh/cosmos-portfolio",
    caseStudyStatus: "complete",
    caseStudy: [
      {
        id: "overview",
        title: "A portfolio that makes room for the work",
        paragraphs: [
          "This portfolio brings together my projects, education, and interest in frontend engineering. It is also a software project in its own right: the structure, content model, and interface need to make a growing body of work easy to explore.",
        ],
      },
      {
        id: "problem",
        title: "Beyond a list of skills",
        paragraphs: [
          "The earlier repository organized everything into one page: a hero, a skills section, project cards, and contact details. Its short project descriptions left little room to explain the problem, the people using a product, or the engineering decisions behind it.",
          "Some content also needed correction. The education copy described an earlier stage of my degree, and the old Portfolio project entry mixed the demo from Basic Portfolio with the source link for this newer application.",
        ],
      },
      {
        id: "users",
        title: "Different readers, different depths",
        paragraphs: [
          "A recruiter needs a quick introduction, selected work, contact details, and a CV. An engineer may want to understand architecture and trade-offs. Someone outside software should be able to understand what a product does before reading its technology list.",
        ],
        items: [
          "Put identity and useful next steps near the beginning.",
          "Give each selected project space for a clear explanation.",
          "Keep technical detail available without making it a prerequisite for understanding the product.",
        ],
      },
      {
        id: "architecture",
        title: "A familiar stack with clearer boundaries",
        paragraphs: [
          "The frontend uses Next.js App Router, React, TypeScript, and Tailwind CSS. Framer Motion provides the existing animation foundation, while Next.js handles local image delivery and page metadata.",
          "Project records now have a typed content model with stable slugs, publication state, media dimensions, and structured case-study sections. Local content readers return only published records. Profile details, journey entries, and writing have their own content files instead of being repeated inside page components.",
          "The repository also contains unused Express and MongoDB scaffolding. The public content is read locally, keeping the presentation layer independent of a separate backend service.",
        ],
      },
      {
        id: "decisions",
        title: "Keep the useful foundation",
        paragraphs: [
          "Keeping the existing framework and local assets avoids a migration that would add little to the reader's experience. Typed local content also gives this small, personally maintained site an understandable starting point without requiring a separate content service.",
          "An overview and a complete case study are distinct editorial states. That lets a project appear with an accurate description while deeper evidence is still being prepared, rather than filling the gaps with invented results.",
        ],
      },
      {
        id: "challenges",
        title: "Separate evidence from presentation",
        paragraphs: [
          "The starting material included useful project links and screenshots alongside unsupported numerical claims and descriptions of administration features that the source did not provide. The content work therefore begins by separating what the repository shows, what the project brief supplies, and what still needs confirmation.",
          "The old Basic Portfolio screenshot remains historical material. It is not used as an image of this application's current interface or paired with a misleading live-demo link.",
        ],
      },
      {
        id: "outcome",
        title: "An inspectable foundation",
        paragraphs: [
          "The content model can represent a short product overview, a longer engineering case study, or a draft without changing the shape of the pages that read it. The repository is linked below so those decisions can be inspected directly.",
        ],
      },
      {
        id: "lessons",
        title: "What this project makes clear",
        paragraphs: [
          "A portfolio's information architecture is part of its engineering. Clear content boundaries, honest publication states, and preserved source material make it easier to improve the visual experience without losing track of what the work actually demonstrates.",
        ],
      },
    ],
  },
  {
    slug: "movie-box",
    title: "Movie Box",
    summary:
      "A movie discovery interface for browsing films and exploring titles, built around web technologies and the TMDB API.",
    category: "Web application",
    technologies: ["JavaScript", "PWA", "IndexedDB", "TMDB API", "Service Workers"],
    featured: false,
    order: 4,
    publication: "published",
    cover: movieBoxCover,
    gallery: [movieBoxCover],
    liveUrl: "https://cosmoskyeremeh.github.io/movie-box/",
    githubUrl: "https://github.com/CosmosKyeremeh/movie-box",
    caseStudyStatus: "overview",
    caseStudy: [
      {
        id: "overview",
        title: "Exploring a familiar interface pattern",
        paragraphs: [
          "Movie Box is a movie-focused web interface. Its existing project materials describe TMDB integration and a JavaScript implementation, with progressive web app technologies included in the stack.",
        ],
      },
    ],
  },
];
