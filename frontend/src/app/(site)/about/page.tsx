import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import { getProfile } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/content/ContentPages.module.css";

export async function generateMetadata() {
  const profile = await getProfile();
  return pageMetadata("About", profile.description, "/about");
}

export default async function AboutPage() {
  const profile = await getProfile();
  return (
    <>
      <PageHeader
        eyebrow="A little about me"
        title="Curious about the code."
        accent="Careful with the experience."
        description={profile.description}
      />

      <section className="container section two-column" aria-labelledby="about-story">
        <div className="prose">
          <p className="eyebrow">The person behind the interface</p>
          <h2 id="about-story" className="section-title">I care about how it feels to use.</h2>
          <p>
            A working feature is a starting point. I&apos;m interested in the details
            that help someone feel at home in a product: a clear next step, a useful
            response, or an interface that makes a complicated task easier to understand.
          </p>
          <p>
            That is what draws me to frontend engineering. It brings together the
            structure of software and the way people experience it. I also build
            across the stack, because a thoughtful interface needs a dependable
            system behind it.
          </p>
          <p>
            I&apos;m currently in {profile.education.level} of {profile.education.programme}
            {" "}at the {profile.education.institution}. My direction is toward
            software engineering, with a particular interest in product thinking,
            interaction design, and useful web applications.
          </p>
          <Link href="/work" className="text-link">Explore the projects I&apos;m building</Link>
        </div>
        <figure className={styles.portrait}>
          <Image
            src="/profile.jpg"
            alt={`${profile.name} in a computer workspace`}
            width={894}
            height={842}
            sizes="(min-width: 900px) 42vw, 90vw"
            priority
          />
          <figcaption>{profile.name} · {profile.location}</figcaption>
        </figure>
      </section>

      <section className="container section" aria-labelledby="current-focus">
        <SectionHeading label="Where I am now" title="Learning through building." />
        <div className="two-column">
          <div className={`content-panel ${styles.stack}`}>
            <p className="eyebrow">Education</p>
            <h3>{profile.education.programme}</h3>
            <p className="muted">{profile.education.institution}</p>
            <span className="tag">{profile.education.level}</span>
            <p><Link href="/journey" className="text-link">Explore my journey</Link></p>
          </div>
          <div className={`content-panel ${styles.stack}`}>
            <p className="eyebrow">Current focus</p>
            <h3 id="current-focus">The questions I keep coming back to</h3>
            <ul className={styles.focusList}>
              {profile.currentFocus.map((focus) => <li key={focus}>{focus}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="container section prose">
        <p className="eyebrow">A conversation is a good start</p>
        <h2 className="section-title">Building something thoughtful?</h2>
        <p>I&apos;d like to hear about the problem, the people it serves, and the experience you want to create.</p>
        <div className={styles.actions}>
          <Link href="/contact" className="button button-primary">Let&apos;s talk</Link>
          <Link href="/resume" className="button button-secondary">View résumé</Link>
        </div>
      </section>
    </>
  );
}
