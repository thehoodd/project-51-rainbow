import React from "react";
import Link from "next/link";
import styles from "./LegalDocumentPage.module.css";

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface LegalDocumentPageProps {
  eyebrow: string;
  title: string;
  lead: string;
  sections: LegalSection[];
  crossLinkLabel: string;
  crossLinkHref: string;
}

export function LegalPlaceholder({ token }: { token: string }) {
  return <mark className={styles.placeholder}>[{token}]</mark>;
}

export function LegalInlineLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return href.startsWith("/") ? (
    <Link href={href} className={styles.inlineLink}>
      {children}
    </Link>
  ) : (
    <a href={href} className={styles.inlineLink}>
      {children}
    </a>
  );
}

export default function LegalDocumentPage({
  eyebrow,
  title,
  lead,
  sections,
  crossLinkLabel,
  crossLinkHref,
}: LegalDocumentPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.effectiveRow}>
            <span>Effective Date:</span>
            <LegalPlaceholder token="EFFECTIVE DATE" />
          </div>
        </header>

        <nav className={styles.tocCard} aria-label={`${title} sections`}>
          <h2 className={styles.tocTitle}>Quick Section Links</h2>
          <ol className={styles.tocList}>
            {sections.map((section, idx) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={styles.tocLink}>
                  <span className={styles.tocNum}>{idx + 1}.</span>
                  <span>{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.sections}>
          {sections.map((section, idx) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={styles.sectionCard}
            >
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNumber} aria-hidden="true">
                  {idx + 1}
                </span>
                <h2 id={`${section.id}-heading`} className={styles.sectionTitle}>
                  {section.title}
                </h2>
              </div>
              <div className={styles.sectionBody}>{section.content}</div>
            </section>
          ))}
        </div>

        <aside className={styles.footerNavCard} aria-label="Related legal and contact links">
          <p className={styles.footerNavText}>
            Questions about our policies or data practices?
          </p>
          <div className={styles.footerNavActions}>
            <Link href={crossLinkHref} className={styles.footerNavSecondaryBtn}>
              {crossLinkLabel}
            </Link>
            <Link href="/contact" className={styles.footerNavBtn}>
              Contact Us →
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
