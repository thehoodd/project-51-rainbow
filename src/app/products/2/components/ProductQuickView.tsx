'use client';

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import styles from '../ProductsV2.module.css';

// Developer switch for the popup backdrop shape behind the product:
// - "fullpill": full vertical capsule rounded on top AND bottom -> styles.qvStageFullPill in ProductsV2.module.css
// - "halfpill": rounded top arch with soft flat bottom          -> styles.qvStageHalfPill in ProductsV2.module.css
const PILL_SHAPE: 'fullpill' | 'halfpill' = 'fullpill';

// Duration (ms) for the projector-wheel transition along the top half circle.
// Wheel positions along the arc:
//   0 deg = left edge (shrunk, faded out)
//  90 deg = middle (full size, upright, in focus)
// 180 deg = right edge (shrunk, faded out)
// Motion follows cubic-bezier(0.22, 1, 0.36, 1) across 600ms (keep in sync with --qv-wheel-speed).
const CAROUSEL_DURATION_MS = 600;
const REDUCED_FADE_MS = 220;

export interface ProductQuickViewProps {
  product: Product | null;
  categoryProducts: Product[];
  archFillColor: string;
  isFavourite: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavourite: (productId: string) => void;
}

// Evaluates CSS cubic-bezier(0.22, 1, 0.36, 1) at normalized time t in [0, 1].
function evalWheelEase(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const cx1 = 0.22;
  const cx2 = 0.36;
  const sampleX = (u: number) =>
    3 * (1 - u) * (1 - u) * u * cx1 + 3 * (1 - u) * u * u * cx2 + u * u * u;
  const sampleXDeriv = (u: number) =>
    3 * (1 - u) * (1 - u) * cx1 +
    6 * (1 - u) * u * (cx2 - cx1) +
    3 * u * u * (1 - cx2);

  let u = t;
  for (let i = 0; i < 6; i++) {
    const err = sampleX(u) - t;
    if (Math.abs(err) < 1e-5) break;
    const d = sampleXDeriv(u);
    if (Math.abs(d) < 1e-5) break;
    u = Math.min(1, Math.max(0, u - err / d));
  }
  const omt = 1 - u;
  return 3 * omt * omt * u + 3 * omt * u * u + u * u * u;
}

// Shortest wrapped offset in (-total/2, total/2] with deterministic tie breaking for even counts.
function signedWheelOffset(
  itemIdx: number,
  trackPos: number,
  total: number,
  tieBias: 1 | -1
): number {
  if (total <= 1) return 0;
  let diff = (((itemIdx - trackPos) % total) + total) % total;
  if (diff > total / 2) diff -= total;
  if (Math.abs(Math.abs(diff) - total / 2) < 1e-4) {
    diff = tieBias * (total / 2);
  }
  return diff;
}

function QuickViewDialog({
  initialProduct,
  categoryProducts,
  archFillColor,
  isFavourite,
  onClose,
  onSelectProduct,
  onToggleFavourite,
}: Omit<ProductQuickViewProps, 'product'> & { initialProduct: Product }) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const imgRefs = useRef<Map<string, HTMLImageElement>>(new Map());

  const initialIdx = Math.max(
    0,
    categoryProducts.findIndex((p) => p.id === initialProduct.id)
  );
  const [shown, setShown] = useState<Product>(initialProduct);

  // Continuous carousel refs (updated strictly in layout effect, rAF, and input handlers)
  const trackPosRef = useRef<number>(initialIdx);
  const animFromRef = useRef<number>(initialIdx);
  const animToRef = useRef<number>(initialIdx);
  const animStartRef = useRef<number>(0);
  const tieBiasRef = useRef<1 | -1>(1);
  const rafRef = useRef<number | null>(null);
  const isAnimatingRef = useRef<boolean>(false);

  const touchRef = useRef<{
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    vx: number;
    basePos: number;
    lockedHorizontal: boolean;
  } | null>(null);

  const applyWheelPositions = useCallback(
    (pos: number) => {
      const total = categoryProducts.length;
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 600;
      const rx = isMobile ? 78 : 122;
      const ry = isMobile ? 30 : 44;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      categoryProducts.forEach((item, idx) => {
        const el = slotRefs.current.get(item.id);
        if (!el) return;

        const d = signedWheelOffset(idx, pos, total, tieBiasRef.current);
        const absD = Math.abs(d);

        if (absD >= 1) {
          el.style.visibility = 'hidden';
          el.style.opacity = '0';
          el.style.zIndex = '1';
          el.style.transform = reducedMotion
            ? 'translate3d(0px, 0px, 0px) scale(1)'
            : `translate3d(${(d < 0 ? -rx : rx).toFixed(2)}px, ${ry.toFixed(2)}px, 0px) scale(0.46)`;
          return;
        }

        el.style.visibility = 'visible';
        el.style.zIndex = absD < 0.35 ? '3' : '2';

        if (reducedMotion) {
          el.style.opacity = Math.max(0, 1 - absD).toFixed(3);
          el.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
          return;
        }

        // Map offset d in [-1, +1] -> upper half circle [0 deg left .. 90 deg middle .. 180 deg right]
        const theta = (1 + d) * (Math.PI / 2);
        const x = -rx * Math.cos(theta);
        const y = ry * (1 - Math.sin(theta));
        const scale = 1 - 0.54 * absD;
        const opacity = Math.max(0, 1 - Math.pow(absD, 1.28));

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) scale(${scale.toFixed(3)})`;
      });
    },
    [categoryProducts]
  );

  const stopWheelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    isAnimatingRef.current = false;
  }, []);

  const animateToTrackPos = useCallback(
    (nextTargetPos: number, bias: 1 | -1) => {
      const total = categoryProducts.length;
      if (total <= 1) return;

      stopWheelAnimation();
      tieBiasRef.current = bias;

      const startPos = trackPosRef.current;
      animFromRef.current = startPos;
      animToRef.current = nextTargetPos;
      animStartRef.current = performance.now();
      isAnimatingRef.current = true;

      const targetWrappedIdx = ((Math.round(nextTargetPos) % total) + total) % total;
      const targetProduct = categoryProducts[targetWrappedIdx];
      if (targetProduct) {
        setShown(targetProduct);
        onSelectProduct(targetProduct);
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const duration = reducedMotion ? REDUCED_FADE_MS : CAROUSEL_DURATION_MS;

      const tick = (now: number) => {
        const elapsed = now - animStartRef.current;
        const rawT = Math.min(1, Math.max(0, elapsed / duration));
        const eased = reducedMotion ? rawT : evalWheelEase(rawT);
        const currentPos =
          animFromRef.current + (animToRef.current - animFromRef.current) * eased;

        trackPosRef.current = currentPos;
        applyWheelPositions(currentPos);

        if (rawT < 1) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          trackPosRef.current = animToRef.current;
          applyWheelPositions(animToRef.current);
          rafRef.current = null;
          isAnimatingRef.current = false;
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [categoryProducts, onSelectProduct, applyWheelPositions, stopWheelAnimation]
  );

  // Position slots cleanly on initial paint & resize without React style interference
  useLayoutEffect(() => {
    applyWheelPositions(trackPosRef.current);
  }, [applyWheelPositions]);

  useEffect(() => {
    const handleResize = () => applyWheelPositions(trackPosRef.current);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [applyWheelPositions]);

  // Preload & eagerly decode neighbor images before prev/next is clicked or swiped
  const currentIdx = useMemo(
    () => categoryProducts.findIndex((p) => p.id === shown.id),
    [categoryProducts, shown.id]
  );

  useEffect(() => {
    const total = categoryProducts.length;
    if (total <= 1 || currentIdx === -1) return;

    const neighborOffsets = [-2, -1, 0, 1, 2];
    neighborOffsets.forEach((offset) => {
      const idx = (((currentIdx + offset) % total) + total) % total;
      const item = categoryProducts[idx];
      if (!item) return;
      const imgEl = imgRefs.current.get(item.id);
      if (imgEl && imgEl.complete && typeof imgEl.decode === 'function') {
        imgEl.decode().catch(() => {});
      }
    });
  }, [categoryProducts, currentIdx]);

  const handleStep = useCallback(
    (delta: 1 | -1) => {
      if (categoryProducts.length <= 1) return;
      const anchor = isAnimatingRef.current
        ? animToRef.current
        : Math.round(trackPosRef.current);
      animateToTrackPos(anchor + delta, delta);
    },
    [categoryProducts.length, animateToTrackPos]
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
      stopWheelAnimation();
    };
  }, [onClose, handleStep, stopWheelAnimation]);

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
    if (!canNavigate || e.touches.length !== 1) return;
    stopWheelAnimation();
    const touch = e.touches[0];
    touchRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      lastTime: performance.now(),
      vx: 0,
      basePos: trackPosRef.current,
      lockedHorizontal: false,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchRef.current;
    if (!state || !canNavigate || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (!state.lockedHorizontal) {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.1) {
        state.lockedHorizontal = true;
      } else {
        touchRef.current = null;
        return;
      }
    }

    const now = performance.now();
    const dt = Math.max(1, now - state.lastTime);
    state.vx = (touch.clientX - state.lastX) / dt;
    state.lastX = touch.clientX;
    state.lastTime = now;

    const dragSpan = Math.max(160, stageWrapRef.current?.clientWidth ?? 190);
    const rawOffset = Math.max(-1.05, Math.min(1.05, -dx / dragSpan));
    tieBiasRef.current = rawOffset >= 0 ? 1 : -1;

    const livePos = state.basePos + rawOffset;
    trackPosRef.current = livePos;
    applyWheelPositions(livePos);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const state = touchRef.current;
    touchRef.current = null;
    if (!state || !canNavigate || !state.lockedHorizontal) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - state.startX;
    const dragSpan = Math.max(160, stageWrapRef.current?.clientWidth ?? 190);
    const distThreshold = Math.min(44, dragSpan * 0.22);

    if (Math.abs(dx) > distThreshold || Math.abs(state.vx) > 0.3) {
      const delta: 1 | -1 = dx < 0 || state.vx < -0.3 ? 1 : -1;
      animateToTrackPos(Math.round(state.basePos) + delta, delta);
    } else {
      animateToTrackPos(Math.round(state.basePos), tieBiasRef.current);
    }
  };

  const handleSelectRelated = (rel: Product) => {
    const relIdx = categoryProducts.findIndex((p) => p.id === rel.id);
    if (relIdx === -1 || currentIdx === -1) return;
    const total = categoryProducts.length;
    const diff = signedWheelOffset(relIdx, Math.round(trackPosRef.current), total, 1);
    const dir: 1 | -1 = diff >= 0 ? 1 : -1;
    animateToTrackPos(Math.round(trackPosRef.current) + diff, dir);
  };

  return (
    <div
      className={styles.quickViewBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-quick-view-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.quickViewCard}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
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

          {/* Stationary backdrop pill + continuously animated half-circle wheel slots */}
          <div
            ref={stageWrapRef}
            className={styles.qvStageWrap}
            data-pill-shape={PILL_SHAPE}
          >
            <div
              className={`${styles.qvStage} ${stageShapeClass}`}
              style={{ backgroundColor: archFillColor }}
              aria-hidden="true"
            />

            <div className={styles.qvWheelStage}>
              {categoryProducts.map((item) => {
                const isShown = item.id === shown.id;
                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      if (el) slotRefs.current.set(item.id, el);
                      else slotRefs.current.delete(item.id);
                    }}
                    className={styles.qvWheelSlot}
                    aria-hidden={isShown ? undefined : true}
                  >
                    <Image
                      ref={(imgEl) => {
                        if (imgEl) imgRefs.current.set(item.id, imgEl);
                        else imgRefs.current.delete(item.id);
                      }}
                      src={item.image}
                      alt={isShown ? item.name : ''}
                      width={340}
                      height={340}
                      priority
                      loading="eager"
                      className={styles.qvImg}
                      sizes="(max-width: 600px) 170px, 210px"
                    />
                  </div>
                );
              })}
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

        <div key={shown.id} className={`${styles.qvMetaWrap} ${styles.qvTextFade}`}>
          <span className={styles.qvCategoryPill}>{shown.categoryName}</span>
          <h2 id="v2-quick-view-title" className={styles.qvTitle}>
            {shown.name}
          </h2>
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
