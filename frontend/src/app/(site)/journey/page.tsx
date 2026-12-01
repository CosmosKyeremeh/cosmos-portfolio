import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getJourney, getProfile } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/content/ContentPages.module.css";

export async function generateMetadata() {
  const profile = await getProfile();
  return pageMetadata(
    "Journey",
    `Explore ${profile.name}'s studies and the projects shaping his direction as a software engineer.`,
    "/journey",
  );
}

export default async function JourneyPage() {
  const journey = await getJourney();
  return (
    <>
      <PageHeader
        eyebrow="Studies, projects & direction"
        title="A journey"
        accent="through building."
        description="The ideas and projects shaping how I think about software. Open an entry to explore a little further."
      />
      <section className="container section" aria-label="Education and project milestones">
        {journey.length > 0 ? <ul className="timeline">
          {journey.map((entry) => (
            <li className="timeline-entry" key={entry.id}>
              <p className="eyebrow">{entry.category === "education" ? "Education" : "Project"}</p>
              <details className={styles.details}>
                <summary>
                  {entry.title}
                  {entry.label && <span>{entry.label}</span>}
                </summary>
                <div className="prose">
                  <p>{entry.summary}</p>
                  {entry.href && <Link href={entry.href} className="text-link">Explore {entry.label || entry.title}</Link>}
                </div>
              </details>
            </li>
          ))}
        </ul> : (
          <div className="empty-state">
            <h2 className="section-title">More of the journey to come.</h2>
            <p className="page-description">New milestones will appear here as they are published.</p>
          </div>
        )}
      </section>
      <section className="container section prose">
        <p className="eyebrow">The next chapter</p>
        <h2 className="section-title">More to learn. More to build.</h2>
        <p>My direction is software engineering, with frontend craftsmanship and the people using a product at the center of the work.</p>
        <div className={styles.actions}>
          <Link href="/work" className="button button-primary">Explore my work</Link>
          <Link href="/contact" className="button button-secondary">Start a conversation</Link>
        </div>
      </section>
    </>
  );
}
