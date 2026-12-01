import type { JourneyEntry } from "@/types/content";

// These entries are thematic milestones, not a dated employment history.
// Dates and chronological claims should be added only when supplied.
export const journey: JourneyEntry[] = [
  {
    id: "umat",
    title: "Computer Science & Engineering at UMaT",
    category: "education",
    label: "Level 400",
    summary:
      "Studying Computer Science & Engineering at the University of Mines and Technology in Ghana, with a growing focus on frontend engineering and the systems behind useful products.",
    href: "/about",
  },
  {
    id: "local-borga",
    title: "Building around a real commerce context",
    category: "project",
    label: "Local Borga",
    summary:
      "A Ghanaian-focused commerce project for local staples and custom milling orders, listed with Next.js, TypeScript, Tailwind CSS, and Supabase.",
    href: "/work/local-borga",
  },
  {
    id: "movie-box",
    title: "Exploring web application interfaces",
    category: "project",
    label: "Movie Box",
    summary:
      "A movie discovery interface built around JavaScript and TMDB, with progressive web app technologies in its project stack.",
    href: "/work/movie-box",
  },
  {
    id: "portfolio",
    title: "Making space for the thinking behind the work",
    category: "project",
    label: "This portfolio",
    summary:
      "Developing a personal portfolio that connects clear product explanations with the technical decisions behind them.",
    href: "/work/cosmos-portfolio",
  },
];
