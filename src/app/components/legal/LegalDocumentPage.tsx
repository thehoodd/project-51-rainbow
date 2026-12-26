import React from "react";
import Link from "next/link";
import LegalInteractiveBody, {
  type LegalSectionItem,
} from "./LegalInteractiveBody";
import styles from "./LegalDocumentPage.module.css";

export type LegalSection = LegalSectionItem;

export interface LegalDocumentPageProps {
  eyebrow?: string;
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
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.effectiveRow}>
            <span>Effective Date:</span>
            <LegalPlaceholder token="EFFECTIVE DATE" />
          </div>
        </header>

        <LegalInteractiveBody title={title} sections={sections} />

        <aside
          className={styles.footerNavCard}
          aria-label="Related legal and contact links"
        >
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
