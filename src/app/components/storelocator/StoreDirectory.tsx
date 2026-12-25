'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Store } from '@/data/stores';
import styles from './StoreDirectory.module.css';

export interface StoreDirectoryProps {
  stores: Store[];
  heading?: string;
  intro?: string;
  headingId?: string;
}

function getColsForWidth(width: number): 4 | 3 | 2 {
  if (width <= 600) return 2;
  if (width <= 900) return 3;
  return 4;
}

function getBatchSize(cols: 4 | 3 | 2): number {
  return cols === 2 ? 8 : 12;
}

const SPARKLES = [
  { className: styles.sparkle1, char: '✦' },
  { className: styles.sparkle2, char: '✦' },
  { className: styles.sparkle3, char: '✦' },
  { className: styles.sparkle4, char: '✦' },
  { className: styles.sparkle5, char: '✦' },
];

export default function StoreDirectory({
  stores,
  heading = 'Signature Outlets Across India & USA',
  intro = 'Browse our full parlour directory with complete street addresses and pincodes for easy reference.',
  headingId = 'crawlable-stores-title',
}: StoreDirectoryProps) {
  const [cols, setCols] = useState<4 | 3 | 2>(4);
  const [batchCount, setBatchCount] = useState(1);
  const [revealStart, setRevealStart] = useState<number | null>(null);
  const [revealWave, setRevealWave] = useState(0);
  const [btnBounceKey, setBtnBounceKey] = useState(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLOListElement>(null);
  const prevBatchCountRef = useRef(1);
  const lastHeightRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateCols = () => {
      const next = getColsForWidth(window.innerWidth);
      setCols((prev) => (prev === next ? prev : next));
    };

    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  const batchSize = getBatchSize(cols);
  const visibleCount = Math.min(batchCount * batchSize, stores.length);
  const remainingCount = Math.max(0, stores.length - visibleCount);
  const nextRevealCount = Math.min(batchSize, remainingCount);
  const hasMore = remainingCount > 0;
  const previewEnd = hasMore ? Math.min(visibleCount + cols, stores.length) : visibleCount;
  const canToggle = stores.length > batchSize;

  // Measure visible rows + full masked preview row, and smoothly grow viewport height on Show more
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const grid = gridRef.current;
    if (!viewport || !grid) return;

    const clearTimer = () => {
      if (animTimerRef.current !== null) {
        window.clearTimeout(animTimerRef.current);
        animTimerRef.current = null;
      }
    };

    const computeTargetHeight = (): number | null => {
      if (!hasMore) return null;
      const children = Array.from(grid.children) as HTMLElement[];
      if (children.length < visibleCount || visibleCount <= 0) return null;

      let previewBottom = 0;
      for (let i = visibleCount; i < previewEnd && i < children.length; i++) {
        const el = children[i];
        previewBottom = Math.max(previewBottom, el.offsetTop + el.offsetHeight);
      }

      if (previewBottom === 0) return null;
      return previewBottom + 12;
    };

    const applyHeight = (animate: boolean) => {
      clearTimer();
      const target = computeTargetHeight();
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (animate && !prefersReduced && lastHeightRef.current !== null) {
        const startHeight = lastHeightRef.current;
        const endHeight = target ?? grid.scrollHeight;

        if (endHeight > startHeight) {
          viewport.style.transition = 'none';
          viewport.style.height = `${startHeight}px`;
          void viewport.offsetHeight;
          viewport.style.transition = 'height 320ms cubic-bezier(0.22, 1, 0.36, 1)';
          viewport.style.height = `${endHeight}px`;
          lastHeightRef.current = endHeight;

          animTimerRef.current = window.setTimeout(() => {
            animTimerRef.current = null;
            viewport.style.transition = '';
            if (!hasMore) {
              viewport.style.height = 'auto';
            }
          }, 340);
          return;
        }
      }

      viewport.style.transition = '';
      if (target !== null) {
        viewport.style.height = `${target}px`;
        lastHeightRef.current = target;
      } else {
        viewport.style.height = 'auto';
        lastHeightRef.current = grid.scrollHeight;
      }
    };

    const isExpanding = batchCount > prevBatchCountRef.current;
    prevBatchCountRef.current = batchCount;
    applyHeight(isExpanding);

    const observer = new ResizeObserver(() => {
      if (animTimerRef.current === null) {
        applyHeight(false);
      }
    });
    observer.observe(grid);

    return () => {
      clearTimer();
      observer.disconnect();
    };
  }, [batchCount, cols, hasMore, previewEnd, visibleCount]);

  const handleShowMore = () => {
    if (viewportRef.current) {
      lastHeightRef.current = viewportRef.current.getBoundingClientRect().height;
    }
    setRevealStart(visibleCount);
    setRevealWave((prev) => prev + 1);
    setBtnBounceKey((prev) => prev + 1);
    setBatchCount((prev) => prev + 1);
  };

  const handleShowLess = () => {
    setRevealStart(null);
    setBtnBounceKey((prev) => prev + 1);
    setBatchCount(1);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    headingRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 ref={headingRef} id={headingId} className={styles.heading}>
        {heading}
      </h2>
      <p className={styles.intro}>{intro}</p>

      <div
        ref={viewportRef}
        className={`${styles.viewport} ${hasMore ? styles.viewportClipped : ''}`}
      >
        <ol
          ref={gridRef}
          className={styles.grid}
          data-initial={batchCount === 1 ? 'true' : 'false'}
        >
          {stores.map((store, index) => {
            const isHidden = index >= previewEnd;
            const isPreview = hasMore && index >= visibleCount && index < previewEnd;
            const isNewlyRevealed =
              revealStart !== null &&
              index >= revealStart &&
              index < visibleCount;

            const staggerIndex = isNewlyRevealed ? Math.min(index - revealStart, 11) : 0;

            const itemClasses = [
              styles.item,
              isHidden ? styles.itemHidden : '',
              isPreview ? styles.itemPreview : '',
              isNewlyRevealed ? styles.itemPopIn : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li
                key={isNewlyRevealed ? `${store.id}-w${revealWave}` : store.id}
                className={itemClasses}
                style={
                  isNewlyRevealed
                    ? ({ '--reveal-delay': `${staggerIndex * 40}ms` } as React.CSSProperties)
                    : undefined
                }
                aria-hidden={isPreview || isHidden ? true : undefined}
                inert={isPreview || isHidden ? true : undefined}
              >
                <h3 className={styles.itemTitle}>
                  {store.name} — {store.area}
                </h3>
                <p className={styles.itemAddress}>{store.address}</p>
                <div className={styles.itemLinks}>
                  {store.phone && (
                    <a
                      href={`tel:${store.phone.replace(/\s+/g, '')}`}
                      className={styles.phoneLink}
                    >
                      {store.phone}
                    </a>
                  )}
                  <a
                    href={store.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directionsLink}
                  >
                    View on Google Maps ↗
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {hasMore && (
        <div className={styles.actionOverlayWrap}>
          <div className={styles.buttonStage}>
            {SPARKLES.map((sp, i) => (
              <span key={i} className={`${styles.sparkle} ${sp.className}`} aria-hidden="true">
                {sp.char}
              </span>
            ))}
            <button
              key={`more-${btnBounceKey}`}
              type="button"
              onClick={handleShowMore}
              className={`${styles.toggleBtn} ${btnBounceKey > 0 ? styles.toggleBtnBounce : ''}`}
            >
              <span>Show more ({nextRevealCount})</span>
              <svg
                className={`${styles.arrowIcon} ${styles.arrowDown}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {canToggle && !hasMore && (
        <div className={styles.showLessWrap}>
          <div className={styles.buttonStage}>
            {SPARKLES.map((sp, i) => (
              <span key={i} className={`${styles.sparkle} ${sp.className}`} aria-hidden="true">
                {sp.char}
              </span>
            ))}
            <button
              key={`less-${btnBounceKey}`}
              type="button"
              onClick={handleShowLess}
              className={`${styles.toggleBtn} ${btnBounceKey > 0 ? styles.toggleBtnBounce : ''}`}
            >
              <span>Show less</span>
              <svg
                className={`${styles.arrowIcon} ${styles.arrowUp}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
