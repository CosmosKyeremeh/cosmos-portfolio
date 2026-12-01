import Image from "next/image";
import type { ContentBlock } from "@/types/content";
import styles from "./ContentPages.module.css";

export function getReadingMinutes(blocks: ContentBlock[]): number {
  const text = blocks
    .map((block) => {
      switch (block.type) {
        case "heading":
        case "paragraph":
          return block.text;
        case "list":
          return block.items.join(" ");
        case "code":
          return block.code;
        case "image":
          return block.media.caption || "";
      }
    })
    .join(" ")
    .trim();

  return Math.max(1, Math.ceil((text ? text.split(/\s+/).length : 0) / 200));
}

export function formatPublishedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Publication date unavailable";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div id="article-body" className={`prose ${styles.articleBody}`}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading": {
            const Heading = block.level === 2 ? "h2" : "h3";
            return <Heading id={block.id} key={block.id}>{block.text}</Heading>;
          }
          case "paragraph":
            return <p key={index}>{block.text}</p>;
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return <List key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</List>;
          }
          case "code":
            return (
              <figure key={index}>
                <pre className={styles.code} tabIndex={0} aria-label={block.language ? `${block.language} code example` : "Code example"}>
                  <code>{block.code}</code>
                </pre>
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          case "image":
            return (
              <figure key={index}>
                <Image
                  src={block.media.src}
                  alt={block.media.alt}
                  width={block.media.width}
                  height={block.media.height}
                  sizes="(min-width: 960px) 65vw, 90vw"
                />
                {block.media.caption && <figcaption>{block.media.caption}</figcaption>}
              </figure>
            );
        }
      })}
    </div>
  );
}
