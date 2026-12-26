import React from 'react';
import Link from 'next/link';
import styles from './ComingSoonSection.module.css';

export type ComingSoonTheme = 'cream' | 'purple';

export interface ComingSoonSectionProps {
  theme: ComingSoonTheme;
  label: string;
  title: string;
  lead: string;
  description: string;
  artwork: React.ReactNode;
}

const CONTACT_PHONE_DISPLAY = '+91 96248 00051';
const CONTACT_PHONE_HREF = 'tel:+919624800051';
const CONTACT_EMAIL = 'info@51rainbowicecream.com';
const CONTACT_EMAIL_HREF = 'mailto:info@51rainbowicecream.com';

export default function ComingSoonSection({
  theme,
  label,
  title,
  lead,
  description,
  artwork,
}: ComingSoonSectionProps) {
  const isPurple = theme === 'purple';

  return (
    <main
      className={`${styles.page} ${isPurple ? styles.themePurple : styles.themeCream}`}
    >
      <section className={styles.section} aria-labelledby="coming-soon-title">
        <div className={styles.container}>
          <div className={styles.grid}>
            <div className={styles.introGroup}>
              <p className={styles.labelPill}>{label}</p>
              <h1 id="coming-soon-title" className={styles.title}>
                {title}
              </h1>
              <p className={styles.lead}>{lead}</p>
              <p className={styles.description}>{description}</p>
            </div>

            <div className={styles.buttonGroup}>
              <Link href="/contact" className={styles.ctaButton}>
                <span>Contact us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className={styles.artworkGroup}>{artwork}</div>

            <div className={styles.contactGroup} aria-label="Direct contact details">
              <a
                href={CONTACT_PHONE_HREF}
                className={styles.contactLink}
                aria-label={`Call ${CONTACT_PHONE_DISPLAY}`}
              >
                <span className={styles.contactTag}>Phone</span>
                <span className={styles.contactValue}>{CONTACT_PHONE_DISPLAY}</span>
              </a>

              <a
                href={CONTACT_EMAIL_HREF}
                className={styles.contactLink}
                aria-label={`Email ${CONTACT_EMAIL}`}
              >
                <span className={styles.contactTag}>Email</span>
                <span className={styles.contactValue}>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>

        {isPurple && (
          <div className={styles.bottomWave} aria-hidden="true">
            <svg
              viewBox="0 0 1440 72"
              preserveAspectRatio="none"
              className={styles.bottomWaveSvg}
            >
              <path
                d="M0 32 C120 68 240 4 360 36 C480 68 600 8 720 34 C840 60 960 10 1080 38 C1200 66 1320 12 1440 34 L1440 72 L0 72 Z"
                fill="#fffcee"
              />
            </svg>
          </div>
        )}
      </section>
    </main>
  );
}
