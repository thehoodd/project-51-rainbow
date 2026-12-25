'use client';

import React, { useEffect, useRef } from 'react';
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
  onSelectCategory: (slug: string) => void;
  onSearchChange: (value: string) => void;
}

export default function CategoryStickyBar({
  items,
  activeSlug,
  searchQuery,
  totalProducts,
  onSelectCategory,
  onSearchChange,
}: CategoryStickyBarProps) {
  const railRef = useRef<HTMLDivElement>(null);

  // Keep active category pill centered in horizontal rail without scrolling page vertically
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
  }, [activeSlug]);

  return (
    <div className={styles.stickyBarWrap} role="region" aria-label="Category quick jump and search">
      <div className={styles.stickyBarInner}>
        <nav
          ref={railRef}
          className={styles.thumbRail}
          aria-label="Product collections"
        >
          {items.map(({ category, thumbImage }) => {
            const isActive = category.slug === activeSlug;
            return (
              <button
                key={category.slug}
                type="button"
                data-cat-pill={category.slug}
                onClick={() => onSelectCategory(category.slug)}
                aria-current={isActive ? 'true' : undefined}
                className={`${styles.catThumbBtn} ${isActive ? styles.catThumbActive : ''}`}
              >
                <span className={styles.catThumbCircle} aria-hidden="true">
                  <Image
                    src={thumbImage}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className={styles.catThumbImg}
                    sizes="36px"
                  />
                </span>
                <span>{category.name}</span>
              </button>
            );
          })}
        </nav>

        <div className={styles.searchWrap}>
          <span className={styles.searchIcon} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${totalProducts} treats...`}
            aria-label="Search products by name"
            className={styles.searchInput}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className={styles.searchClear}
              aria-label="Clear product search"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
