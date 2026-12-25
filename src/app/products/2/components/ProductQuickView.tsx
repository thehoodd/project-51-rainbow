'use client';

import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import styles from '../ProductsV2.module.css';

export interface ProductQuickViewProps {
  product: Product | null;
  categoryProducts: Product[];
  categorySubtitle: string;
  archFillColor: string;
  isFavourite: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavourite: (productId: string) => void;
}

export default function ProductQuickView({
  product,
  categoryProducts,
  categorySubtitle,
  archFillColor,
  isFavourite,
  onClose,
  onSelectProduct,
  onToggleFavourite,
}: ProductQuickViewProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentIdx = useMemo(() => {
    if (!product) return -1;
    return categoryProducts.findIndex((p) => p.id === product.id);
  }, [product, categoryProducts]);

  const handleStep = useCallback(
    (delta: number) => {
      if (categoryProducts.length <= 1 || currentIdx === -1) return;
      const nextIdx =
        (currentIdx + delta + categoryProducts.length) % categoryProducts.length;
      onSelectProduct(categoryProducts[nextIdx]);
    },
    [categoryProducts, currentIdx, onSelectProduct]
  );

  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(-1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose, handleStep]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const others = categoryProducts.filter((p) => p.id !== product.id);
    if (others.length <= 3) return others;
    const start = currentIdx >= 0 ? currentIdx % others.length : 0;
    return [0, 1, 2].map((offset) => others[(start + offset) % others.length]);
  }, [product, categoryProducts, currentIdx]);

  if (!product) return null;

  const canNavigate = categoryProducts.length > 1;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || !canNavigate) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      handleStep(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className={styles.quickViewBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-quick-view-title"
      aria-describedby="v2-quick-view-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.quickViewCard}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className={styles.sheetHandle} aria-hidden="true" />

        <div className={styles.qvTopControls}>
          <button
            type="button"
            className={`${styles.qvHeartBtn} ${isFavourite ? styles.heartBtnActive : ''}`}
            onClick={() => onToggleFavourite(product.id)}
            aria-pressed={isFavourite}
            aria-label={
              isFavourite
                ? `Remove ${product.name} from My Picks`
                : `Save ${product.name} to My Picks`
            }
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isFavourite ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            className={styles.qvCloseBtn}
            onClick={onClose}
            aria-label="Close product quick view"
          >
            ×
          </button>
        </div>

        <div className={styles.qvMediaRow}>
          {canNavigate && (
            <button
              type="button"
              className={styles.qvArrowBtn}
              onClick={() => handleStep(-1)}
              aria-label="Previous product in collection"
            >
              ‹
            </button>
          )}

          <div
            className={styles.qvStage}
            style={{ backgroundColor: archFillColor }}
          >
            <Image
              key={product.id}
              src={product.image}
              alt={product.name}
              width={340}
              height={340}
              className={styles.qvImg}
              sizes="(max-width: 600px) 220px, 260px"
            />
          </div>

          {canNavigate && (
            <button
              type="button"
              className={styles.qvArrowBtn}
              onClick={() => handleStep(1)}
              aria-label="Next product in collection"
            >
              ›
            </button>
          )}
        </div>

        <span className={styles.qvCategoryPill}>{product.categoryName}</span>
        <h2 id="v2-quick-view-title" className={styles.qvTitle}>
          {product.name}
        </h2>
        <p id="v2-quick-view-desc" className={styles.qvDesc}>
          {categorySubtitle}
        </p>

        <div className={styles.qvActions}>
          <Link href="/storelocator" className={styles.qvStoreBtn}>
            Find a store <span aria-hidden="true">→</span>
          </Link>
        </div>

        {relatedProducts.length > 0 && (
          <div className={styles.qvRelatedWrap}>
            <span className={styles.qvRelatedHeading}>
              More from {product.categoryName}
            </span>
            <div className={styles.qvRelatedGrid}>
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProduct(rel)}
                  className={styles.qvRelatedCard}
                >
                  <span className={styles.qvRelatedThumb} aria-hidden="true">
                    <Image
                      src={rel.image}
                      alt=""
                      width={52}
                      height={52}
                      className={styles.qvRelatedImg}
                      sizes="52px"
                    />
                  </span>
                  <span className={styles.qvRelatedName}>{rel.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
