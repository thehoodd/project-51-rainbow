"use client";

import React, { useState } from "react";
import styles from "./LegalDocumentPage.module.css";

export interface LegalSectionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalInteractiveBodyProps {
  title: string;
  sections: LegalSectionItem[];
}

export default function LegalInteractiveBody({
  title,
  sections,
}: LegalInteractiveBodyProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleTouchActivate = (
    e: React.PointerEvent<HTMLElement>,
    sectionId: string
  ) => {
    if (e.pointerType === "touch") {
      setActiveId((prev) => (prev === sectionId ? null : sectionId));
    }
  };

  return (
    <>
      <nav className={styles.tocCard} aria-label={`${title} sections`}>
        <h2 className={styles.tocTitle}>Quick Section Links</h2>
        <ol className={styles.tocList}>
          {sections.map((section, idx) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={styles.tocLink}
                onClick={() => setActiveId(section.id)}
              >
                <span className={styles.tocNum}>{idx + 1}.</span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.sections}>
        {sections.map((section, idx) => {
          const isActive = activeId === section.id;
          return (
            <section
              key={section.id}
              id={section.id}
              tabIndex={-1}
              aria-labelledby={`${section.id}-heading`}
              onPointerDown={(e) => handleTouchActivate(e, section.id)}
              className={`${styles.sectionBlock} ${
                isActive ? styles.sectionBlockActive : ""
              }`}
            >
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNumber} aria-hidden="true">
                  {idx + 1}
                </span>
                <h2 id={`${section.id}-heading`} className={styles.sectionTitle}>
                  {section.title}
                </h2>
              </div>

              <div className={styles.sectionLineTrack} aria-hidden="true">
                <span className={styles.sectionLine} />
              </div>

              <div className={styles.sectionBody}>{section.content}</div>
            </section>
          );
        })}
      </div>
    </>
  );
}
