"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cleanLink, useStudio } from "./studio-store";
import styles from "./site.module.css";

const intro = {
  type: "From the artist",
  title: "Live sax in Asaba",
  body: "Explore live sax for weddings, birthdays, conferences and concerts in Asaba. For performance clips, see the Watch section.",
};

export function Updates() {
  const { posts } = useStudio();
  const published = posts.filter(post => post.published);
  return <section className={styles.journal} id="updates" aria-labelledby="updates-heading">
    <div className={styles.wrap}>
      <h2 id="updates-heading">Artist <em>updates.</em></h2>
      <div className={styles.updateGrid}>
        {published.length ? published.map(post => {
          const url = cleanLink(post.url);
          return <article className={styles.updateCard} key={post.id}>
            {post.cover?.startsWith("data:image/") && <Image className={styles.postCover} src={post.cover} alt="" width={720} height={405} unoptimized />}
            <p className={styles.kicker}>{post.type}</p>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            {url && <a className={styles.textLink} href={url} target="_blank" rel="noreferrer">Open link <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </article>;
        }) : <article className={styles.updateCard}>
          <p className={styles.kicker}>{intro.type}</p><h3>{intro.title}</h3><p>{intro.body}</p>
          <a className={styles.textLink} href="#live">Performance clips <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>}
      </div>
    </div>
  </section>;
}
