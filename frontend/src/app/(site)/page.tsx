import Image from "next/image";
import Link from "next/link";
import { Code2, Layers3, MousePointer2, Sparkles } from "lucide-react";
import { getFeaturedProjects, getProfile } from "@/lib/public-content";
import { pageMetadata, siteUrl } from "@/lib/site";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import PointerSurface from "@/components/interaction/PointerSurface";
import MagneticLink from "@/components/interaction/MagneticLink";

export const metadata = pageMetadata("Thoughtful software, human experiences", "I'm Cosmos Kyeremeh, a Computer Science & Engineering student building thoughtful digital products, from interface to backend.", "/");

export default async function HomePage() {
  const [profile, projects] = await Promise.all([getProfile(), getFeaturedProjects()]);
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Person", name: profile.name, url: siteUrl.href, image: new URL("/profile.jpg", siteUrl).href, sameAs: [profile.github, profile.linkedin], description: profile.description, affiliation: { "@type": "CollegeOrUniversity", name: profile.education.institution } },
    { "@type": "WebSite", name: "Cosmos Kyeremeh", url: siteUrl.href },
  ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="hero container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" />Software, with a human side</p>
        <p className="hero-intro">Hey, I’m {profile.shortName}.</p>
        <h1 id="hero-title">Thoughtful code.<br /><em>Human experiences.</em></h1>
        <p className="hero-description">I build digital products with care for the people using them. Frontend is where I find my flow. The rest of the stack is how I bring it all together.</p>
        <div className="hero-actions"><MagneticLink href="/work" className="button button-primary">Explore my work</MagneticLink><Link href="/resume" className="button button-secondary">View résumé</Link></div>
        <div className="hero-context"><span>Computer Science & Engineering</span><span>UMaT · Ghana</span></div>
      </div>
      <div className="hero-visual">
        <PointerSurface className="portrait-surface" tilt>
          <div className="portrait-frame"><Image src="/profile.jpg" alt="Cosmos Kyeremeh in a computer workspace" fill priority sizes="(max-width: 700px) 88vw, (max-width: 1100px) 40vw, 440px" /><span className="portrait-shade" /></div>
          <div className="portrait-caption"><span>Curiosity, in progress.</span><span>{profile.name}</span></div>
          <div className="portrait-corner portrait-corner-tl" aria-hidden="true" /><div className="portrait-corner portrait-corner-br" aria-hidden="true" />
        </PointerSurface>
        <div className="workspace-note"><div className="workspace-note-icon"><Code2 size={21} /></div><div><span>Where logic meets feeling</span><strong>Building from both sides.</strong></div></div>
        <span className="hero-side-label" aria-hidden="true">THINK · BUILD · REFINE</span>
      </div>
    </section>
    <div className="container"><div className="focus-strip"><span><MousePointer2 size={16} />Frontend thinking</span><span><Layers3 size={17} />Full-stack building</span><span><Sparkles size={16} />Human-centered interfaces</span></div></div>
    <section className="container section selected-work" id="projects" aria-labelledby="selected-title">
      <SectionHeading label="A few things I’m building" title="Selected work." link={{ href: "/work", text: "Explore all work" }} />
      <h2 id="selected-title" className="sr-only">Selected projects</h2>
      <div className="project-grid home-project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index === 0} />)}</div>
    </section>
    <section className="about-teaser" id="about"><div className="container about-teaser-grid"><div><p className="eyebrow">More than a stack of tools</p><h2 className="section-title">I like the part where<br /><em>it starts to make sense.</em></h2></div><div className="prose"><p>I’m a Level 400 Computer Science & Engineering student at UMaT. I’m drawn to the space between a useful idea and an interface that feels natural.</p><p>That means thinking about the whole product: what someone needs, what the system does, and the small details that connect the two.</p><Link className="text-link" href="/about">A little more about me</Link></div></div></section>
    <section className="container section lab-teaser"><PointerSurface className="lab-invitation"><div><p className="eyebrow">A space to follow my curiosity</p><h2 className="section-title">Some ideas need<br /><em>a little play.</em></h2><p>Small experiments in depth, motion, and how an interface responds.</p><Link href="/lab" className="button button-secondary">Step into the Lab</Link></div><div className="lab-sculpture" aria-hidden="true"><div /><div /><div /><span>move. explore. discover.</span></div></PointerSurface></section>
  </>;
}
