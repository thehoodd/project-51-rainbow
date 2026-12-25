'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import styles from '../ProductsV2.module.css';

export interface MyPicksModalProps {
  isOpen: boolean;
  picks: Product[];
  onClose: () => void;
  onRemovePick: (productId: string) => void;
  onInspectProduct: (product: Product) => void;
}

export default function MyPicksModal({
  isOpen,
  picks,
  onClose,
  onRemovePick,
  onInspectProduct,
}: MyPicksModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.quickViewBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-my-picks-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`${styles.quickViewCard} ${styles.picksModalCard}`}>
        <div className={styles.sheetHandle} aria-hidden="true" />

        <div className={styles.picksHeader}>
          <div>
            <span className={styles.qvCategoryPill}>SAVED ON THIS DEVICE</span>
            <h2 id="v2-my-picks-title" className={styles.picksTitle}>
              My Picks ({picks.length})
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className={styles.picksCloseBtn}
            onClick={onClose}
            aria-label="Close My Picks list"
          >
            ×
          </button>
        </div>

        {picks.length > 0 ? (
          <>
            <ul className={styles.picksList}>
              {picks.map((item) => (
                <li key={item.id} className={styles.picksRow}>
                  <button
                    type="button"
                    className={styles.picksItemBtn}
                    onClick={() => onInspectProduct(item)}
                  >
                    <span className={styles.picksThumbWrap} aria-hidden="true">
                      <Image
                        src={item.image}
                        alt=""
                        width={56}
                        height={56}
                        className={styles.picksThumbImg}
                        sizes="56px"
                      />
                    </span>
                    <span className={styles.picksMeta}>
                      <span className={styles.picksCat}>{item.categoryName}</span>
                      <span className={styles.picksName}>{item.name}</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    className={styles.picksRemoveBtn}
                    onClick={() => onRemovePick(item.id)}
                    aria-label={`Remove ${item.name} from My Picks`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className={styles.picksFooter}>
              <Link href="/storelocator" className={styles.qvStoreBtn}>
                Find a store <span aria-hidden="true">→</span>
              </Link>
            </div>
          </>
        ) : (
          <div className={styles.picksEmpty}>
            <p className={styles.qvDesc}>
              No treats saved yet. Tap the heart on any card to keep your favourite scoops and desserts handy.
            </p>
            <button type="button" onClick={onClose} className={styles.showToggleBtn}>
              Browse flavours
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
