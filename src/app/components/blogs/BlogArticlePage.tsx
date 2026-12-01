import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/app/content/blog-data";
import styles from "./BlogArticlePage.module.css";

interface BlogArticlePageProps {
  post: BlogPost;
}

export default function BlogArticlePage({ post }: BlogArticlePageProps) {
  return (
    <main className={styles.articlePage}>
      <article className={styles.article}>
        <Link className={styles.backLink} href="/blogs">
          <span aria-hidden="true">←</span> All stories
        </Link>

        <header className={styles.articleHeader}>
          <span className={styles.category}>{post.category}</span>
          <h1>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>
        </header>

        {post.coverImage && (
          <div className={styles.coverImage}>
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 600px) 90vw, 820px"
              priority
            />
          </div>
        )}

        <div className={styles.articleBody}>
          {post.content.map((paragraph, index) => (
            <p key={`${post.slug}-paragraph-${index}`}>{paragraph}</p>
          ))}
        </div>

        <footer className={styles.articleFooter}>
          <Link className={styles.backLink} href="/blogs">
            <span aria-hidden="true">←</span> Explore more stories
          </Link>
        </footer>
      </article>
    </main>
  );
}
