'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import styles from '../ProductsV2.module.css';

// Developer switch for the popup backdrop shape behind the product:
// - "fullpill": full vertical capsule rounded on top AND bottom -> styles.qvStageFullPill in ProductsV2.module.css
// - "halfpill": rounded top arch with soft flat bottom          -> styles.qvStageHalfPill in ProductsV2.module.css
const PILL_SHAPE: 'fullpill' | 'halfpill' = 'fullpill';

// Duration (ms) for the projector-wheel transition along the top half circle:
//   0 deg = left edge (shrunk, faded out)
//  90 deg = middle (full size, upright, in focus)
// 180 deg = right edge (shrunk, faded out)
// Keep in sync with --qv-wheel-speed in ProductsV2.module.css.
const CAROUSEL_DURATION_MS = 500;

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

type WheelDirection = 'next' | 'prev';

interface WheelState {
  current: Product;
  outgoing: Product | null;
  dir: WheelDirection;
  tick: number;
}

function QuickViewDialog({
  initialProduct,
  categoryProducts,
  categorySubtitle,
  archFillColor,
  isFavourite,
  onClose,
  onSelectProduct,
  onToggleFavourite,
}: Omit<ProductQuickViewProps, 'product'> & { initialProduct: Product }) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const currentIdRef = useRef<string>(initialProduct.id);
  const outgoingTimerRef = useRef<number | null>(null);

  const [carousel, setCarousel] = useState<WheelState>(() => ({
    current: initialProduct,
    outgoing: null,
    dir: 'next',
    tick: 0,
  }));

  const shown = carousel.current;

  const stepToProduct = useCallback(
    (nextProduct: Product, dir: WheelDirection) => {
      if (nextProduct.id === currentIdRef.current) return;
      currentIdRef.current = nextProduct.id;

      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }

      setCarousel((prev) => ({
        current: nextProduct,
        outgoing: prev.current.id === nextProduct.id ? null : prev.current,
        dir,
        tick: prev.tick + 1,
      }));
      onSelectProduct(nextProduct);

      outgoingTimerRef.current = window.setTimeout(() => {
        outgoingTimerRef.current = null;
        setCarousel((prev) =>
          prev.outgoing ? { ...prev, outgoing: null } : prev
        );
      }, CAROUSEL_DURATION_MS);
    },
    [onSelectProduct]
  );

  const handleStep = useCallback(
    (delta: 1 | -1) => {
      if (categoryProducts.length <= 1) return;
      const activeIdx = categoryProducts.findIndex(
        (p) => p.id === currentIdRef.current
      );
      if (activeIdx === -1) return;
      const nextIdx =
        (activeIdx + delta + categoryProducts.length) % categoryProducts.length;
      const target = categoryProducts[nextIdx];
      stepToProduct(target, delta > 0 ? 'next' : 'prev');
    },
    [categoryProducts, stepToProduct]
  );

  useEffect(() => {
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
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
    };
  }, [onClose, handleStep]);

  const currentIdx = useMemo(
    () => categoryProducts.findIndex((p) => p.id === shown.id),
    [categoryProducts, shown.id]
  );

  const adjacentProducts = useMemo(() => {
    if (categoryProducts.length <= 1 || currentIdx === -1) return [];
    const prevIdx =
      (currentIdx - 1 + categoryProducts.length) % categoryProducts.length;
    const nextIdx = (currentIdx + 1) % categoryProducts.length;
    return [categoryProducts[prevIdx], categoryProducts[nextIdx]];
  }, [categoryProducts, currentIdx]);

  const relatedProducts = useMemo(() => {
    const others = categoryProducts.filter((p) => p.id !== shown.id);
    if (others.length <= 3) return others;
    const start = currentIdx >= 0 ? currentIdx % others.length : 0;
    return [0, 1, 2].map((offset) => others[(start + offset) % others.length]);
  }, [shown.id, categoryProducts, currentIdx]);

  const canNavigate = categoryProducts.length > 1;
  const stageShapeClass =
    PILL_SHAPE === 'fullpill' ? styles.qvStageFullPill : styles.qvStageHalfPill;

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

  const handleSelectRelated = (rel: Product) => {
    const relIdx = categoryProducts.findIndex((p) => p.id === rel.id);
    let dir: WheelDirection = 'next';
    if (currentIdx !== -1 && relIdx !== -1) {
      const forwardSteps =
        (relIdx - currentIdx + categoryProducts.length) % categoryProducts.length;
      dir = forwardSteps <= categoryProducts.length / 2 ? 'next' : 'prev';
    }
    stepToProduct(rel, dir);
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
            onClick={() => onToggleFavourite(shown.id)}
            aria-pressed={isFavourite}
            aria-label={
              isFavourite
                ? `Remove ${shown.name} from My Picks`
                : `Save ${shown.name} to My Picks`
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

          {/* Stationary backdrop pill + upright rotating projector-wheel stage in front */}
          <div className={styles.qvStageWrap} data-pill-shape={PILL_SHAPE}>
            <div
              className={`${styles.qvStage} ${stageShapeClass}`}
              style={{ backgroundColor: archFillColor }}
              aria-hidden="true"
            />

            <div className={styles.qvWheelStage}>
              {carousel.outgoing && (
                <div
                  key={`qv-out-${carousel.tick}-${carousel.outgoing.id}`}
                  className={`${styles.qvWheelSlot} ${
                    carousel.dir === 'next'
                      ? styles.qvSlideOutLeft
                      : styles.qvSlideOutRight
                  }`}
                  aria-hidden="true"
                >
                  <Image
                    src={carousel.outgoing.image}
                    alt=""
                    width={340}
                    height={340}
                    priority
                    className={styles.qvImg}
                    sizes="(max-width: 600px) 170px, 210px"
                  />
                </div>
              )}

              <div
                key={`qv-in-${carousel.tick}-${shown.id}`}
                className={`${styles.qvWheelSlot} ${
                  carousel.tick > 0
                    ? carousel.dir === 'next'
                      ? styles.qvSlideInFromRight
                      : styles.qvSlideInFromLeft
                    : ''
                }`}
              >
                <Image
                  src={shown.image}
                  alt={shown.name}
                  width={340}
                  height={340}
                  priority
                  className={styles.qvImg}
                  sizes="(max-width: 600px) 170px, 210px"
                />
              </div>
            </div>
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

        {/* Preload immediate Prev/Next items so the wheel curve never flashes empty */}
        {adjacentProducts.length > 0 && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 1,
              height: 1,
              opacity: 0,
              overflow: 'hidden',
              pointerEvents: 'none',
            }}
          >
            {adjacentProducts.map((adj, idx) => (
              <Image
                key={`qv-preload-${idx}-${adj.id}`}
                src={adj.image}
                alt=""
                width={340}
                height={340}
                priority
                sizes="(max-width: 600px) 170px, 210px"
              />
            ))}
          </div>
        )}

        <div
          key={`qv-meta-${carousel.tick}`}
          className={`${styles.qvMetaWrap} ${
            carousel.tick > 0 ? styles.qvTextFade : ''
          }`}
        >
          <span className={styles.qvCategoryPill}>{shown.categoryName}</span>
          <h2 id="v2-quick-view-title" className={styles.qvTitle}>
            {shown.name}
          </h2>
          <p id="v2-quick-view-desc" className={styles.qvDesc}>
            {categorySubtitle}
          </p>
        </div>

        <div className={styles.qvActions}>
          <Link href="/storelocator" className={styles.qvStoreBtn}>
            Find a store <span aria-hidden="true">→</span>
          </Link>
        </div>

        {relatedProducts.length > 0 && (
          <div className={styles.qvRelatedWrap}>
            <span className={styles.qvRelatedHeading}>
              More from {shown.categoryName}
            </span>
            <div className={styles.qvRelatedGrid}>
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => handleSelectRelated(rel)}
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

export default function ProductQuickView({
  product,
  ...rest
}: ProductQuickViewProps) {
  if (!product) return null;
  return <QuickViewDialog initialProduct={product} {...rest} />;
}
