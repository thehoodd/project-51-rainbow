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

export default function StoreDirectory({
  stores,
  heading = 'Signature Outlets Across India & USA',
  intro = 'Browse our full parlour directory with complete street addresses and pincodes for easy reference.',
  headingId = 'crawlable-stores-title',
}: StoreDirectoryProps) {
  const [cols, setCols] = useState<4 | 3 | 2>(4);
  const [batchCount, setBatchCount] = useState(1);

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
  const hasMore = visibleCount < stores.length;
  const previewEnd = hasMore ? Math.min(visibleCount + cols, stores.length) : visibleCount;
  const canToggle = stores.length > batchSize;

  // Measure visible rows + partial preview row, and animate height smoothly on Show more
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

      // Height up to bottom of last fully visible row
      let visibleBottom = 0;
      const lastRowStart = Math.max(0, visibleCount - cols);
      for (let i = lastRowStart; i < visibleCount && i < children.length; i++) {
        const el = children[i];
        visibleBottom = Math.max(visibleBottom, el.offsetTop + el.offsetHeight);
      }

      // Preview row top & height
      let previewTop = visibleBottom;
      let previewHeight = 0;
      for (let i = visibleCount; i < previewEnd && i < children.length; i++) {
        const el = children[i];
        if (i === visibleCount) previewTop = el.offsetTop;
        previewHeight = Math.max(previewHeight, el.offsetHeight);
      }

      const peek = previewHeight > 0 ? Math.min(Math.round(previewHeight * 0.62), 108) : 0;
      return previewTop + peek;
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
          void viewport.offsetHeight; // force reflow before starting 300ms height roll-down
          viewport.style.transition = 'height 300ms cubic-bezier(0.22, 1, 0.36, 1)';
          viewport.style.height = `${endHeight}px`;
          lastHeightRef.current = endHeight;

          animTimerRef.current = window.setTimeout(() => {
            viewport.style.transition = '';
            if (!hasMore) {
              viewport.style.height = 'auto';
            }
          }, 320);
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

  // Keep current height snapshot accurate before next click
  const handleShowMore = () => {
    if (viewportRef.current) {
      lastHeightRef.current = viewportRef.current.getBoundingClientRect().height;
    }
    setBatchCount((prev) => prev + 1);
  };

  const handleShowLess = () => {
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

            const itemClasses = [
              styles.item,
              isHidden ? styles.itemHidden : '',
              isPreview ? styles.itemPreview : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li
                key={store.id}
                className={itemClasses}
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

        {hasMore && (
          <div className={styles.fadeOverlay}>
            <button
              type="button"
              onClick={handleShowMore}
              className={styles.toggleBtn}
            >
              Show more
            </button>
          </div>
        )}
      </div>

      {canToggle && !hasMore && (
        <div className={styles.showLessWrap}>
          <button
            type="button"
            onClick={handleShowLess}
            className={styles.toggleBtn}
          >
            Show less
          </button>
        </div>
      )}
    </section>
  );
}
