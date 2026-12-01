import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProject, getProjects, getContentSource } from "@/lib/public-content";
import { pageMetadata, siteUrl } from "@/lib/site";
import ProjectCover from "@/components/projects/ProjectCover";
import Gallery from "@/components/interaction/Gallery";

type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  if (getContentSource() === "mongodb") return [];
  return (await getProjects()).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(project.title, project.summary, `/work/${project.slug}`);
}
export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();
  const projects = await getProjects();
  const next = projects[(projects.findIndex(item => item.slug === project.slug) + 1) % projects.length];
  const schema = { "@context": "https://schema.org", "@type": "CreativeWork", name: project.title, description: project.summary, url: new URL(`/work/${project.slug}`, siteUrl).href, author: { "@type": "Person", name: "Cosmos Kyeremeh" } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header className="container case-header"><Link href="/work" className="text-link back-link">All work</Link><p className="eyebrow">{project.category}</p><h1>{project.title}<span>.</span></h1><p className="page-description">{project.summary}</p><div className="case-actions">
      {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live project<ExternalLink size={16} /></a>}
      {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={17} />View source on GitHub</a>}
    </div></header>
    <div className="container"><div className="case-cover"><ProjectCover project={project} priority /></div><dl className="case-facts"><div><dt>Focus</dt><dd>{project.category}</dd></div>{project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}{project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}{project.technologies.length > 0 && <div><dt>Built with</dt><dd>{project.technologies.join(" · ")}</dd></div>}</dl></div>
    <div className="container section case-layout"><aside className="case-sidebar"><p className="eyebrow">Inside the project</p><nav aria-label="Case study sections">{project.caseStudy.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}{project.gallery.length > 0 && <a href="#gallery">A closer look</a>}</nav></aside><article className="case-body">{project.caseStudy.map(section => <section key={section.id} id={section.id} className="prose case-section"><h2>{section.title}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}{project.caseStudyStatus === "overview" && <div className="editorial-note"><p className="eyebrow">There’s more to this story</p><p>A deeper case study is on the way, with the decisions, challenges, and lessons behind the product.</p></div>}{project.gallery.length > 0 && <section id="gallery" className="case-section"><h2 className="section-title">A closer look.</h2><Gallery images={project.gallery} /></section>}</article></div>
    {next && <section className="container next-project"><span className="eyebrow">Keep exploring</span><Link href={`/work/${next.slug}`}>{next.title}<span>{next.category}</span></Link></section>}
  </>;
}
