import React from 'react';
import Link from 'next/link';
import FaqAccordion, { FaqItem } from './FaqAccordion';
import styles from './FaqSection.module.css';

export type { FaqItem };

export interface FaqSectionProps {
  items: FaqItem[];
  heading?: string;
  headingId?: string;
  showContactCta?: boolean;
  className?: string;
}

export default function FaqSection({
  items,
  heading = 'Frequently Asked Questions',
  headingId = 'faq-section-title',
  showContactCta = true,
  className,
}: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby={headingId}
    >
      <header className={styles.header}>
        <span className={styles.pill}>FAQs</span>
        <h2 id={headingId} className={styles.heading}>
          {heading}
        </h2>
      </header>

      <FaqAccordion items={items} />

      {showContactCta && (
        <div className={styles.ctaRow}>
          <span className={styles.ctaText}>Have any other questions?</span>
          <Link href="/contact" className={styles.ctaLink}>
            Contact Us <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  );
}
