'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ProductCategory } from '@/data/categories';
import styles from '../ProductsV2.module.css';

export interface CategoryThumbItem {
  category: ProductCategory;
  thumbImage: string;
}

export interface CategoryStickyBarProps {
  items: CategoryThumbItem[];
  activeSlug: string;
  searchQuery: string;
  totalProducts: number;
  scrollProgress: number;
  onSelectCategory: (slug: string) => void;
  onSearchChange: (value: string) => void;
}

export default function CategoryStickyBar({
  items,
  activeSlug,
  searchQuery,
  totalProducts,
  scrollProgress,
  onSelectCategory,
  onSearchChange,
}: CategoryStickyBarProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isStuck, setIsStuck] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [pillPos, setPillPos] = useState<{ left: number; width: number } | null>(null);

  const searchExpanded = isSearchOpen || searchQuery.length > 0;

  const updateRailScrollState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setCanScrollLeft(rail.scrollLeft > 4);
    setCanScrollRight(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
  }, []);

  const syncGlidingPill = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLElement>(`[data-cat-pill="${activeSlug}"]`);
    if (!activeBtn) return;

    setPillPos({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
    });
  }, [activeSlug]);

  // Measure header bottom + sticky bar height accurately for seam-free docking & jump offsets
  useEffect(() => {
    const syncOffsets = () => {
      const pageEl = barRef.current?.closest('[data-v2-page]') as HTMLElement | null;
      const headerEl = document.querySelector<HTMLElement>('header');
      if (!pageEl) return;

      const headerH = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 64;
      const dripExtra = window.innerWidth <= 480 ? 50 : window.innerWidth <= 1024 ? 54 : 56;
      const stickyTop = headerH + dripExtra;
      pageEl.style.setProperty('--v2-sticky-top', `${stickyTop}px`);

      if (barRef.current) {
        const barH = Math.round(barRef.current.getBoundingClientRect().height);
        pageEl.style.setProperty('--v2-sticky-bottom', `${stickyTop + barH}px`);
      }
    };

    syncOffsets();
    window.addEventListener('resize', syncOffsets);
    return () => window.removeEventListener('resize', syncOffsets);
  }, [searchExpanded]);

  // Track stuck state accurately against dynamic --v2-sticky-top
  useEffect(() => {
    let rafId: number | null = null;
    const checkStuck = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const sentinel = sentinelRef.current;
        const bar = barRef.current;
        if (!sentinel || !bar) return;
        const stickyTop = parseFloat(window.getComputedStyle(bar).top) || 120;
        setIsStuck(sentinel.getBoundingClientRect().top <= stickyTop + 1);
      });
    };

    checkStuck();
    window.addEventListener('scroll', checkStuck, { passive: true });
    window.addEventListener('resize', checkStuck);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkStuck);
      window.removeEventListener('resize', checkStuck);
    };
  }, []);

  // Update edge fade/arrows & gliding pill size/position
  useEffect(() => {
    updateRailScrollState();
    syncGlidingPill();

    const rail = railRef.current;
    if (!rail) return;

    const ro = new ResizeObserver(() => {
      updateRailScrollState();
      syncGlidingPill();
    });
    ro.observe(rail);

    let alive = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (alive) {
          updateRailScrollState();
          syncGlidingPill();
        }
      });
    }

    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [updateRailScrollState, syncGlidingPill, searchExpanded]);

  // Smoothly scroll active category chip into view inside horizontal rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLElement>(`[data-cat-pill="${activeSlug}"]`);
    if (!activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - rail.clientWidth / 2 + activeBtn.offsetWidth / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    syncGlidingPill();
  }, [activeSlug, syncGlidingPill]);

  const handleOpenSearch = () => {
    setIsSearchOpen(true);
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  };

  const handleCloseSearch = () => {
    onSearchChange('');
    setIsSearchOpen(false);
  };

  const handleStepRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: dir * Math.max(200, Math.round(rail.clientWidth * 0.6)),
      behavior: 'smooth',
    });
  };

  const fadeAttr =
    canScrollLeft && canScrollRight
      ? 'both'
      : canScrollLeft
        ? 'left'
        : canScrollRight
          ? 'right'
          : 'none';

  return (
    <>
      <div ref={sentinelRef} className={styles.stickySentinel} aria-hidden="true" />
      <div
        ref={barRef}
        className={`${styles.stickyBarWrap} ${isStuck ? styles.stickyBarStuck : ''}`}
        role="region"
        aria-label="Category quick jump and search"
      >
        <div className={styles.stickyBarInner}>
          <div className={styles.railOuter}>
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleStepRail(-1)}
                className={`${styles.railArrowBtn} ${styles.railArrowLeft}`}
                aria-label="Scroll categories left"
              >
                ‹
              </button>
            )}

            <nav
              ref={railRef}
              onScroll={updateRailScrollState}
              data-fade={fadeAttr}
              className={styles.thumbRail}
              aria-label="Product collections"
            >
              {pillPos && (
                <span
                  aria-hidden="true"
                  className={styles.glidingPill}
                  style={{
                    width: `${pillPos.width}px`,
                    transform: `translate3d(${pillPos.left}px, -50%, 0)`,
                  }}
                />
              )}

              {items.map(({ category, thumbImage }) => {
                const isActive = category.slug === activeSlug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    data-cat-pill={category.slug}
                    onClick={() => onSelectCategory(category.slug)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`${styles.catThumbBtn} ${
                      isActive ? styles.catThumbActive : ''
                    }`}
                  >
                    <span className={styles.catThumbCircle} aria-hidden="true">
                      <Image
                        src={thumbImage}
                        alt=""
                        width={32}
                        height={32}
                        loading="lazy"
                        className={styles.catThumbImg}
                        sizes="32px"
                      />
                    </span>
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </nav>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleStepRail(1)}
                className={`${styles.railArrowBtn} ${styles.railArrowRight}`}
                aria-label="Scroll categories right"
              >
                ›
              </button>
            )}
          </div>

          <div
            className={`${styles.searchControl} ${
              searchExpanded ? styles.searchControlOpen : ''
            }`}
          >
            {!searchExpanded ? (
              <button
                type="button"
                onClick={handleOpenSearch}
                className={styles.searchIconBtn}
                aria-label={`Search ${totalProducts} treats`}
                aria-expanded="false"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            ) : (
              <div className={styles.searchFieldBox}>
                <span className={styles.searchIcon} aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.preventDefault();
                      handleCloseSearch();
                    }
                  }}
                  placeholder={`Search ${totalProducts} treats...`}
                  aria-label="Search products by name"
                  className={styles.searchInput}
                />
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  className={styles.searchClear}
                  aria-label="Close and clear product search"
                >
                  ×
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Thin orange scroll progress line docked along the bottom edge of the category bar */}
        <div className={styles.barProgressTrack} aria-hidden="true">
          <div
            className={styles.barProgressFill}
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </div>
    </>
  );
}
