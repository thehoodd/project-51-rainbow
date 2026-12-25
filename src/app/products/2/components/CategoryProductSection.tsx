'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import styles from '../ProductsV2.module.css';

export interface CategoryProductSectionProps {
  category: ProductCategory;
  products: Product[];
  tintBg: string;
  initialCount: number;
  isExpanded: boolean;
  isSearching: boolean;
  highlightProductId: string | null;
  onToggleExpand: (slug: string, sectionEl: HTMLElement | null) => void;
  onOpenQuickView: (product: Product, triggerEl: HTMLButtonElement) => void;
}

export default function CategoryProductSection({
  category,
  products,
  tintBg,
  initialCount,
  isExpanded,
  isSearching,
  highlightProductId,
  onToggleExpand,
  onOpenQuickView,
}: CategoryProductSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  if (products.length === 0) return null;

  const canExpand = !isSearching && products.length > initialCount;
  const isCollapsed = canExpand && !isExpanded;
  const shownProducts = isCollapsed ? products.slice(0, initialCount) : products;

  return (
    <section
      ref={sectionRef}
      id={`v2-cat-${category.slug}`}
      data-category-section={category.slug}
      aria-labelledby={`v2-heading-${category.slug}`}
      className={styles.categorySection}
      style={{ backgroundColor: tintBg }}
    >
      <header className={styles.categoryHeader}>
        <div className={styles.categoryTitleGroup}>
          <span className={styles.categoryCountPill}>
            {products.length} {products.length === 1 ? 'flavour' : 'flavours'}
          </span>
          <h2 id={`v2-heading-${category.slug}`} className={styles.categoryTitle}>
            {category.name}
          </h2>
          <p className={styles.categorySubtitle}>{category.subtitle}</p>
        </div>
      </header>

      <div
        className={`${styles.productGrid} ${isCollapsed ? styles.productGridCollapsed : ''}`}
      >
        {shownProducts.map((product, idx) => {
          const isHighlighted = highlightProductId === product.id;
          return (
            <div
              key={product.id}
              className={`${styles.productGridCell} ${
                isExpanded && idx >= initialCount ? styles.cardReveal : ''
              }`}
              style={
                isExpanded && idx >= initialCount
                  ? { animationDelay: `${Math.min((idx - initialCount) * 35, 350)}ms` }
                  : undefined
              }
            >
              <button
                type="button"
                data-product-card-id={product.id}
                onClick={(e) => onOpenQuickView(product, e.currentTarget)}
                className={`${styles.productCard} ${
                  isHighlighted ? styles.productCardHighlight : ''
                }`}
              >
                <span className={styles.productArch} aria-hidden="true">
                  <Image
                    src={product.image}
                    alt=""
                    width={260}
                    height={260}
                    loading="lazy"
                    className={styles.productCardImg}
                    sizes="(max-width: 600px) 44vw, (max-width: 1024px) 28vw, 240px"
                  />
                </span>
                <span className={styles.productCardName}>{product.name}</span>
              </button>
            </div>
          );
        })}
      </div>

      {canExpand && (
        <div className={styles.sectionFooter}>
          <button
            type="button"
            className={styles.showToggleBtn}
            aria-expanded={isExpanded}
            onClick={() => onToggleExpand(category.slug, sectionRef.current)}
          >
            {isExpanded ? 'Show less' : 'Show more'}
          </button>
        </div>
      )}
    </section>
  );
}
