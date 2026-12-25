'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import styles from '../ProductsV2.module.css';

export interface ProductQuickViewProps {
  product: Product | null;
  categorySubtitle: string;
  onClose: () => void;
}

export default function ProductQuickView({
  product,
  categorySubtitle,
  onClose,
}: ProductQuickViewProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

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
      <div className={styles.quickViewCard}>
        <div className={styles.sheetHandle} aria-hidden="true" />

        <button
          ref={closeBtnRef}
          type="button"
          className={styles.qvCloseBtn}
          onClick={onClose}
          aria-label="Close product quick view"
        >
          ×
        </button>

        <div className={styles.qvStage}>
          <Image
            src={product.image}
            alt={product.name}
            width={340}
            height={340}
            className={styles.qvImg}
            sizes="(max-width: 600px) 240px, 270px"
          />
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
      </div>
    </div>
  );
}
