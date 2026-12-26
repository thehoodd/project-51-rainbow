'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import styles from '../ProductsV2.module.css';

export interface HeroSpotlightProps {
  featuredProduct: Product;
  preloadSpinProduct?: Product | null;
  stageTint: string;
  floatingAccents: Product[];
  categories: ProductCategory[];
  totalProducts: number;
  bounceKey: number;
  sprinkleKey: number;
  isSpinning: boolean;
  onFlavourSpin: () => void;
  onPickFloating: (product: Product) => void;
  onJumpToProduct: (product: Product) => void;
}

const SPRINKLES = [
  { x: '-118px', y: '-110px', rot: '-35deg', color: '#F1592B' },
  { x: '115px', y: '-118px', rot: '28deg', color: '#6D5686' },
  { x: '-148px', y: '-18px', rot: '-65deg', color: '#F5B841' },
  { x: '150px', y: '-24px', rot: '52deg', color: '#F1592B' },
  { x: '-124px', y: '86px', rot: '18deg', color: '#6D5686' },
  { x: '128px', y: '80px', rot: '-24deg', color: '#F5B841' },
  { x: '-58px', y: '-148px', rot: '14deg', color: '#6D5686' },
  { x: '62px', y: '-145px', rot: '-18deg', color: '#F1592B' },
  { x: '-82px', y: '118px', rot: '-42deg', color: '#F1592B' },
  { x: '84px', y: '114px', rot: '38deg', color: '#6D5686' },
];

export default function HeroSpotlight({
  featuredProduct,
  preloadSpinProduct,
  stageTint,
  floatingAccents,
  categories,
  totalProducts,
  bounceKey,
  sprinkleKey,
  isSpinning,
  onFlavourSpin,
  onPickFloating,
  onJumpToProduct,
}: HeroSpotlightProps) {
  const heroRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const floatPosClasses = [styles.floatingOne, styles.floatingTwo, styles.floatingThree];
  const floatDepths = [14, -18, 12];

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = heroRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--hero-mx', nx.toFixed(3));
      el.style.setProperty('--hero-my', ny.toFixed(3));
    });
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--hero-mx', '0');
    el.style.setProperty('--hero-my', '0');
  };

  // Morph variant rotates gently per spin/product change
  const blobState = bounceKey % 3;

  return (
    <section
      ref={heroRef}
      className={`${styles.hero} ${isSpinning ? styles.heroSpinning : ''}`}
      aria-label="Discover 51 Rainbow treats"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.heroInner}>
        {/* Left: Playful Headline + Flavour Spin & Jump Actions */}
        <div className={styles.heroCopyCol}>
          <div className={styles.heroSticker}>
            <span className={styles.heroStickerStar} aria-hidden="true">
              ✦
            </span>
            <span>
              {categories.length} Collections · {totalProducts} Real Treats
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            What&apos;s your <span className={styles.heroTitleAccent}>scoop</span> today?
          </h1>

          <p className={styles.heroSubtitle}>
            Handcrafted with 100% pure milk, fresh fruits, and artisan recipes. Give the
            wheel a spin or tap any treat to jump straight to its flavour.
          </p>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={`${styles.surpriseBtn} ${isSpinning ? styles.surpriseBtnSpinning : ''}`}
              onClick={onFlavourSpin}
              aria-label="Flavour Spin — randomly cycle and land on a treat"
            >
              <span className={styles.spinIcon} aria-hidden="true">
                ✦
              </span>
              <span>{isSpinning ? 'Spinning…' : 'Flavour Spin'}</span>
            </button>

            <button
              type="button"
              className={styles.jumpBtn}
              onClick={() => onJumpToProduct(featuredProduct)}
            >
              <span>Jump to {featuredProduct.name}</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        {/* Right: Large Spotlight Product on Tinted Organic Blob + 3 Interactive Floaters */}
        <div className={styles.heroStageCol}>
          <div className={styles.organicStage}>
            <div
              className={`${styles.organicBlob} ${
                blobState === 1
                  ? styles.organicBlobAlt1
                  : blobState === 2
                    ? styles.organicBlobAlt2
                    : ''
              }`}
              style={{ '--stage-tint': stageTint } as React.CSSProperties}
              aria-hidden="true"
            />

            {sprinkleKey > 0 && (
              <div
                key={`sprinkle-burst-${sprinkleKey}`}
                className={styles.sprinkleBurst}
                aria-hidden="true"
              >
                {SPRINKLES.map((sp) => (
                  <span
                    key={`sprinkle-${sp.x}-${sp.y}`}
                    className={styles.sprinkleDot}
                    style={
                      {
                        '--sx': sp.x,
                        '--sy': sp.y,
                        '--srot': sp.rot,
                        backgroundColor: sp.color,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}

            {floatingAccents.slice(0, 3).map((accent, idx) => (
              <div
                key={`floating-${accent.categorySlug}-${accent.id}`}
                className={`${styles.floatingParallaxWrap} ${floatPosClasses[idx] ?? ''}`}
                style={
                  {
                    '--depth': `${floatDepths[idx] ?? 12}px`,
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  onClick={() => onPickFloating(accent)}
                  aria-label={`Put ${accent.name} in the spotlight`}
                  title={accent.name}
                  className={`${styles.floatingMiniBtn} ${
                    featuredProduct.id === accent.id ? styles.floatingMiniActive : ''
                  }`}
                >
                  <Image
                    src={accent.image}
                    alt=""
                    width={96}
                    height={96}
                    priority
                    className={styles.floatingMiniImg}
                    sizes="96px"
                  />
                </button>
              </div>
            ))}

            <div
              key={`spotlight-frame-${bounceKey}`}
              className={`${styles.spotlightFrame} ${
                isSpinning
                  ? styles.spotlightFlick
                  : bounceKey > 0
                    ? styles.spotlightBounce
                    : ''
              }`}
            >
              <Image
                src={featuredProduct.image}
                alt={`${featuredProduct.name} (${featuredProduct.categoryName})`}
                width={360}
                height={360}
                priority
                className={styles.spotlightImg}
                sizes="(max-width: 600px) 160px, (max-width: 1024px) 220px, 280px"
              />
            </div>

            {preloadSpinProduct && (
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
                <Image
                  src={preloadSpinProduct.image}
                  alt=""
                  width={360}
                  height={360}
                  priority
                  sizes="(max-width: 600px) 160px, (max-width: 1024px) 220px, 280px"
                />
              </div>
            )}

            <div className={styles.spotlightCaption} aria-live="polite">
              <span className={styles.spotlightCat}>{featuredProduct.categoryName}</span>
              <span className={styles.spotlightName}>{featuredProduct.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slim Scrolling Category Ribbon */}
      <div className={styles.heroRibbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          {[0, 1].map((dupIdx) => (
            <div key={`ribbon-group-${dupIdx}`} className={styles.ribbonGroup}>
              {categories.map((cat) => (
                <span key={`ribbon-${dupIdx}-${cat.slug}`} className={styles.ribbonItem}>
                  <span>{cat.name}</span>
                  <span className={styles.ribbonDot}>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
