'use client';

import React from 'react';
import { MOOD_OPTIONS, MoodId } from '../moodUtils';
import styles from '../ProductsV2.module.css';

export interface MoodPickerBarProps {
  selectedMood: MoodId | null;
  hasActiveFilter: boolean;
  matchCount: number;
  totalCount: number;
  onSelectMood: (mood: MoodId | null) => void;
  onResetFilters: () => void;
}

export default function MoodPickerBar({
  selectedMood,
  hasActiveFilter,
  matchCount,
  totalCount,
  onSelectMood,
  onResetFilters,
}: MoodPickerBarProps) {
  return (
    <section className={styles.moodSection} aria-label="Pick your mood filter">
      <div className={styles.moodInner}>
        <div className={styles.moodHeader}>
          <h2 className={styles.moodTitle}>Pick your mood</h2>
          <p className={styles.moodStatus} role="status" aria-live="polite">
            {hasActiveFilter
              ? `Showing ${matchCount} of ${totalCount} treats`
              : `${totalCount} treats matched by flavour words`}
          </p>
        </div>

        <div className={styles.moodChipsRow} role="group" aria-label="Flavour mood filters">
          {MOOD_OPTIONS.map((mood) => {
            const isSelected = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectMood(isSelected ? null : mood.id)}
                className={`${styles.moodChip} ${isSelected ? styles.moodChipActive : ''}`}
              >
                <span
                  className={styles.moodDot}
                  style={{ backgroundColor: isSelected ? '#FFFFFF' : mood.dotColor }}
                  aria-hidden="true"
                />
                <span>{mood.label}</span>
              </button>
            );
          })}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className={styles.moodResetBtn}
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
