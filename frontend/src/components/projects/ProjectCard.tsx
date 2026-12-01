import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import type { Project } from "@/types/content";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
    <Link className="project-cover-link" href={`/work/${project.slug}`} data-cursor="Explore"><ProjectCover project={project} /><span className="sr-only">Read about {project.title}</span></Link>
    <div className="project-card-body">
      <div className="project-meta"><span>{project.category}</span>{project.status && <span>{project.status}</span>}</div>
      <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      {project.technologies.length > 0 && <ul className="project-technologies" aria-label={`${project.title} technologies`}>{project.technologies.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}</ul>}
      <div className="project-card-actions"><Link href={`/work/${project.slug}`} className="text-link">{project.caseStudyStatus === "complete" ? "Read the case study" : "Explore the project"}</Link><div>
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live site`}><ExternalLink size={18} /></a>}
        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}><Github size={18} /></a>}
      </div></div>
    </div>
  </article>;
}
