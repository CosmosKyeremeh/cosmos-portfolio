import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getFeaturedProjects, getProfile } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/content/ContentPages.module.css";

export async function generateMetadata() {
  const profile = await getProfile();
  return pageMetadata(
    "Résumé",
    `${profile.name}'s education, technical focus, selected projects, and downloadable CV.`,
    "/resume",
  );
}

const skills = ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "Supabase"];

export default async function ResumePage() {
  const [projects, profile] = await Promise.all([getFeaturedProjects(), getProfile()]);

  return (
    <>
      <PageHeader
        eyebrow="Résumé"
        title="The useful details,"
        accent="in one place."
        description="A quick view of my education, technical focus, and selected work."
      >
        <div className={styles.actions}>
          <a href={profile.cv} download="Cosmos-Kyeremeh-CV.pdf" className="button button-primary">Download current CV</a>
          <a href={profile.cv} className="button button-secondary">Open PDF</a>
        </div>
        {profile.cvUpdateNote && <p className="muted" style={{ marginTop: "1rem" }}>{profile.cvUpdateNote}. The existing PDF remains available.</p>}
      </PageHeader>

      <article className="container section" aria-label="Résumé summary">
        <div className="content-panel">
          <header className={styles.resumeHeader}>
            <h2 className="section-title">{profile.name}</h2>
            <p>{profile.role}</p>
            <p className="muted">{profile.location}</p>
            <address className={styles.resumeContacts}>
              <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="text-link" href={profile.github}>GitHub</a>
              <a className="text-link" href={profile.linkedin}>LinkedIn</a>
            </address>
          </header>

          <section className={styles.resumeSection} aria-labelledby="resume-profile">
            <h3 id="resume-profile">Profile</h3>
            <p className="page-description">{profile.description}</p>
          </section>

          <section className={styles.resumeSection} aria-labelledby="resume-education">
            <h3 id="resume-education">Education</h3>
            <p><strong>{profile.education.programme}</strong></p>
            <p className="muted">{profile.education.institution} ({profile.education.abbreviation})</p>
            <p>{profile.education.level}</p>
          </section>

          <section className={styles.resumeSection} aria-labelledby="resume-skills">
            <h3 id="resume-skills">Tools & technologies</h3>
            <ul className="tags" aria-label="Technologies represented in my projects">
              {skills.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
            </ul>
          </section>

          <section className={styles.resumeSection} aria-labelledby="resume-projects">
            <h3 id="resume-projects">Selected projects</h3>
            <div className={styles.resumeProjects}>
              {projects.length === 0 && <p className="muted">Selected project updates will appear here.</p>}
              {projects.map((project) => (
                <div key={project.slug}>
                  <h4>{project.title}</h4>
                  <p className="muted">{project.summary}</p>
                  <Link href={`/work/${project.slug}`} className="text-link">Read about {project.title}</Link>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.resumeSection} aria-labelledby="resume-focus">
            <h3 id="resume-focus">Current focus</h3>
            <ul className={styles.focusList}>
              {profile.currentFocus.map((focus) => <li key={focus}>{focus}</li>)}
            </ul>
          </section>
        </div>
      </article>
    </>
  );
}
