import PageHeader from "@/components/ui/PageHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import { getProjects } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Work", "Explore Printly, Local Borga, and other projects by Cosmos Kyeremeh, with product overviews and engineering case studies.", "/work");
export default async function WorkPage() {
  const projects = await getProjects();
  return <><PageHeader eyebrow="Selected projects" title="Ideas, made" accent="into something useful." description="Campus tools, local commerce, and interfaces built around real needs. A closer look at what I’m building and the thinking behind it." /><section className="container section work-index" aria-label="Projects"><div className="work-index-label"><span>Products & explorations</span><span>A growing collection</span></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div></section></>;
}
