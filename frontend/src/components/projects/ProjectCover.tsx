import Image from "next/image";
import { Printer, Code2 } from "lucide-react";
import type { Project } from "@/types/content";

export default function ProjectCover({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.cover) return <div className={`project-image project-image-${project.slug}`}>
    <Image src={project.cover.src} alt={project.cover.alt} fill priority={priority} sizes="(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 600px" />
    <span className="image-frame" aria-hidden="true" />
  </div>;
  if (project.slug === "printly") return <div className="project-placeholder printly-art" aria-label="Printly project preview; product screenshot coming soon">
    <div className="paper-stack" aria-hidden="true"><div className="paper-back" /><div className="paper-front"><Printer size={30} strokeWidth={1.4} /><strong>Printly<span>.</span></strong><span className="paper-rule" /><span className="paper-rule short" /></div></div>
    <div className="project-art-caption"><span>Less friction.<br />More finished work.</span><small>Screenshot coming soon</small></div>
  </div>;
  return <div className="project-placeholder portfolio-art">
    <Code2 size={24} strokeWidth={1} aria-hidden="true" /><span className="portfolio-art-name">cosmos<span>.</span></span><span className="portfolio-art-line">Code, with a human side.</span><small>The website you’re exploring</small>
  </div>;
}
