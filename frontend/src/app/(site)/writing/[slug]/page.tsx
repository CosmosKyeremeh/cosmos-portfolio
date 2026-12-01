import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody, { formatPublishedDate, getReadingMinutes } from "@/components/content/ArticleBody";
import ReadingTools from "@/components/content/ReadingTools";
import PageHeader from "@/components/ui/PageHeader";
import { getArticle, getArticles, getContentSource, getProfile } from "@/lib/public-content";
import { pageMetadata, siteUrl } from "@/lib/site";
import styles from "@/components/content/ContentPages.module.css";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  if (getContentSource() === "mongodb") return [];
  return (await getArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const profile = await getProfile();
  const base = pageMetadata(article.title, article.summary, `/writing/${article.slug}`);

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [profile.name],
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const [profile, articles] = await Promise.all([getProfile(), getArticles()]);
  const url = new URL(`/writing/${article.slug}`, siteUrl).toString();
  const headings = article.body.filter((block) => block.type === "heading");
  const related = articles.filter((candidate) => (
    candidate.slug !== article.slug && candidate.tags.some((tag) => article.tags.includes(tag))
  )).slice(0, 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: { "@type": "Person", name: profile.name, url: new URL("/about", siteUrl).toString() },
    mainEntityOfPage: url,
    keywords: article.tags.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <PageHeader eyebrow="Writing" title={article.title} description={article.summary}>
        <div className={styles.articleMeta}>
          <span>{profile.name}</span>
          <time dateTime={article.publishedAt}>{formatPublishedDate(article.publishedAt)}</time>
          <span>{getReadingMinutes(article.body)} min read</span>
        </div>
        <ul className="tags" aria-label="Article topics">
          {article.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
        </ul>
      </PageHeader>

      <article className={`container section ${styles.articleLayout}`} aria-label={article.title}>
        <aside className={styles.articleSidebar} aria-label="Reading tools">
          <Link href="/writing" className="text-link">All writing</Link>
          {headings.length > 0 && (
            <nav className={styles.toc} aria-label="On this page">
              <p className="eyebrow">In this note</p>
              <ol>
                {headings.map((heading) => (
                  <li className={heading.level === 3 ? styles.tocSubheading : undefined} key={heading.id}>
                    <a href={`#${heading.id}`}>{heading.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <ReadingTools key={article.slug} title={article.title} url={url} />
        </aside>
        <div className={styles.stack}>
          <ArticleBody blocks={article.body} />
          {related.length > 0 && (
            <section className={styles.related} aria-labelledby="related-writing">
              <h2 id="related-writing" className="section-title">Keep reading</h2>
              <ul>
                {related.map((post) => (
                  <li key={post.slug}>
                    <h3><Link href={`/writing/${post.slug}`} className="text-link">{post.title}</Link></h3>
                    <p className="muted">{post.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
