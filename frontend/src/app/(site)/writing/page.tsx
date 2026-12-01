import Link from "next/link";
import { NotebookPen } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { formatPublishedDate, getReadingMinutes } from "@/components/content/ArticleBody";
import { getArticles, getProfile } from "@/lib/public-content";
import { pageMetadata } from "@/lib/site";
import styles from "@/components/content/ContentPages.module.css";

export async function generateMetadata() {
  const profile = await getProfile();
  return pageMetadata(
    "Writing",
    `A space for ${profile.name}'s engineering notes, project reflections, and ideas about thoughtful interfaces.`,
    "/writing",
  );
}

export default async function WritingPage() {
  const articles = await getArticles();

  return (
    <>
      <PageHeader
        eyebrow="Notes from the work"
        title="Thinking out loud,"
        accent="one idea at a time."
        description="A place for engineering notes, project reflections, and the questions that come with building for people."
      />
      <section className="container section" aria-label="Published writing">
        {articles.length === 0 ? (
          <div className="empty-state">
            <div className={styles.emptyIcon}><NotebookPen size={28} strokeWidth={1.5} aria-hidden="true" /></div>
            <p className="eyebrow">An open notebook</p>
            <h2 className="section-title">The first note is still to come.</h2>
            <p className="page-description">There are no published articles here yet. In the meantime, the projects are a good place to explore what I&apos;m building.</p>
            <div className={styles.actions}>
              <Link href="/work" className="button button-primary">Explore the work</Link>
              <Link href="/lab" className="text-link">Visit the lab</Link>
            </div>
          </div>
        ) : (
          <div className={styles.articleList}>
            {articles.map((article) => (
              <article className="content-panel" key={article.slug}>
                <div className={styles.articleMeta}>
                  <time dateTime={article.publishedAt}>{formatPublishedDate(article.publishedAt)}</time>
                  <span>{getReadingMinutes(article.body)} min read</span>
                </div>
                <h2><Link href={`/writing/${article.slug}`}>{article.title}</Link></h2>
                <p className="page-description">{article.summary}</p>
                <ul className="tags" aria-label="Article topics">
                  {article.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
                </ul>
                <div className={styles.actions}><Link className="text-link" href={`/writing/${article.slug}`}>Read {article.title}</Link></div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
