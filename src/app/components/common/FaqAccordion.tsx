'use client';

import React, { useId, useState } from 'react';
import styles from './FaqSection.module.css';

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className={styles.list}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const btnId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={item.question}
            className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
          >
            <h3 className={styles.questionHeading}>
              <button
                type="button"
                id={btnId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              >
                <span className={styles.numberBadge} aria-hidden="true">
                  {idx + 1}
                </span>
                <span className={styles.questionText}>{item.question}</span>
                <span
                  className={`${styles.toggleButton} ${isOpen ? styles.toggleButtonOpen : ''}`}
                  aria-hidden="true"
                >
                  {isOpen ? '×' : '+'}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              inert={!isOpen || undefined}
              className={`${styles.answerRegion} ${isOpen ? styles.answerRegionOpen : ''}`}
            >
              <div className={styles.answerInner}>
                <div className={styles.answerBody}>
                  <p className={styles.answerText}>{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
