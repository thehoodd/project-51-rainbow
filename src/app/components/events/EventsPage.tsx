import React from 'react';
import ComingSoonSection from '../coming-soon/ComingSoonSection';
import styles from './EventsPage.module.css';

function MeltingEventTicketArtwork() {
  return (
    <div className={styles.artworkBox} aria-hidden="true">
      <div className={styles.ticketCard}>
        {/* Left main body: 51 Rainbow Events */}
        <div className={styles.ticketMain}>
          <div className={styles.ticketBrandRow}>
            <span className={styles.ticketBrandDot} />
            <span className={styles.ticketBrand}>51 Rainbow</span>
          </div>

          <span className={styles.ticketTitle}>Events</span>

          <div className={styles.ticketBand}>
            <span className={`${styles.ticketBandBar} ${styles.ticketBandOrange}`} />
            <span className={`${styles.ticketBandBar} ${styles.ticketBandPurple}`} />
            <span className={`${styles.ticketBandBar} ${styles.ticketBandBlack}`} />
          </div>

          <div className={styles.ticketDripEdge}>
            <svg
              viewBox="0 0 300 32"
              preserveAspectRatio="none"
              className={styles.dripSvg}
              role="presentation"
              focusable="false"
            >
              <path
                d="M1 0 V10 C18 10 24 22 40 16 C56 10 66 28 80 28 C94 28 96 12 114 13 C132 14 138 22 156 18 C174 14 184 26 198 26 C212 26 218 11 236 12 C254 13 266 21 284 14 C291 11 296 8 299 8 V0 Z"
                fill="#fffcee"
              />
              <path
                d="M1 0 V10 C18 10 24 22 40 16 C56 10 66 28 80 28 C94 28 96 12 114 13 C132 14 138 22 156 18 C174 14 184 26 198 26 C212 26 218 11 236 12 C254 13 266 21 284 14 C291 11 296 8 299 8 V0"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Right perforated tear-off stub: Date: coming soon */}
        <div className={styles.ticketStub}>
          <div className={styles.stubCopy}>
            <span className={styles.stubLabel}>Date:</span>
            <span className={styles.stubValue}>coming soon</span>
          </div>

          <div className={styles.stubBars}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className={styles.stubDripEdge}>
            <svg
              viewBox="0 0 160 32"
              preserveAspectRatio="none"
              className={styles.dripSvg}
              role="presentation"
              focusable="false"
            >
              <path
                d="M1 0 V9 C16 9 22 19 38 15 C52 11 58 25 74 25 C90 25 94 11 112 12 C128 13 138 22 159 12 V0 Z"
                fill="#f6e9d5"
              />
              <path
                d="M1 0 V9 C16 9 22 19 38 15 C52 11 58 25 74 25 C90 25 94 11 112 12 C128 13 138 22 159 12 V0"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <ComingSoonSection
      theme="purple"
      label="Coming soon"
      title="Events"
      lead="Save the date. We'll fill it in soon."
      description="Our events are still being planned. Want to ask about one? Get in touch."
      artwork={<MeltingEventTicketArtwork />}
    />
  );
}
