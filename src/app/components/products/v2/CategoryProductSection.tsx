'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import styles from './ProductsV2.module.css';

export interface CategoryProductSectionProps {
  category: ProductCategory;
  products: Product[];
  tintBg: string;
  archFillColor: string;
  initialCount: number;
  isExpanded: boolean;
  isFiltered: boolean;
  highlightProductId: string | null;
  favouriteSet: Set<string>;
  recentPopId: string | null;
  onToggleExpand: (slug: string, sectionEl: HTMLElement | null) => void;
  onOpenQuickView: (product: Product, triggerEl: HTMLButtonElement) => void;
  onToggleFavourite: (productId: string) => void;
}

export default function CategoryProductSection({
  category,
  products,
  tintBg,
  archFillColor,
  initialCount,
  isExpanded,
  isFiltered,
  highlightProductId,
  favouriteSet,
  recentPopId,
  onToggleExpand,
  onOpenQuickView,
  onToggleFavourite,
}: CategoryProductSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasEntered(true);
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { rootMargin: '60px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (products.length === 0) return null;

  const canExpand = !isFiltered && products.length > initialCount;
  const isCollapsed = canExpand && !isExpanded;
  const shownProducts = isCollapsed ? products.slice(0, initialCount) : products;

  return (
    <section
      ref={sectionRef}
      id={`v2-cat-${category.slug}`}
      data-category-section={category.slug}
      aria-labelledby={`v2-heading-${category.slug}`}
      className={`${styles.categorySection} ${hasEntered ? styles.categoryEntered : ''}`}
      style={
        {
          backgroundColor: tintBg,
          '--cat-arch-fill': archFillColor,
        } as React.CSSProperties
      }
    >
      <div className={styles.categoryInner}>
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

          <Link
            href={`/products/${category.slug}`}
            className={styles.categoryViewLink}
          >
            <span>View collection</span>
            <span className={styles.categoryViewArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </header>

        <div
          className={`${styles.productGrid} ${isCollapsed ? styles.productGridCollapsed : ''}`}
        >
          {shownProducts.map((product, idx) => {
            const isHighlighted = highlightProductId === product.id;
            const isFav = favouriteSet.has(product.id);
            const isPopping = recentPopId === product.id;

            return (
              <div
                key={product.id}
                className={`${styles.productGridCell} ${
                  hasEntered ? styles.cardStaggerIn : ''
                } ${isExpanded && idx >= initialCount ? styles.cardReveal : ''}`}
                style={{
                  animationDelay: `${Math.min((idx % 8) * 40, 280)}ms`,
                }}
              >
                <div
                  className={`${styles.productCardWrap} ${
                    isHighlighted ? styles.productCardHighlight : ''
                  }`}
                >
                  <button
                    type="button"
                    data-product-card-id={product.id}
                    onClick={(e) => onOpenQuickView(product, e.currentTarget)}
                    className={styles.productCardBtn}
                    aria-label={`${product.name} — view details`}
                  >
                    <span className={styles.productArch} aria-hidden="true">
                      <span className={styles.productArchFill} />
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

                  <button
                    type="button"
                    onClick={() => onToggleFavourite(product.id)}
                    aria-pressed={isFav}
                    aria-label={
                      isFav
                        ? `Remove ${product.name} from My Picks`
                        : `Save ${product.name} to My Picks`
                    }
                    className={`${styles.heartBtn} ${isFav ? styles.heartBtnActive : ''} ${
                      isPopping ? styles.heartBtnPop : ''
                    }`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill={isFav ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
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
      </div>
    </section>
  );
}
