'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import styles from '../ProductsV2.module.css';

export interface HeroSpotlightProps {
  featuredProduct: Product;
  floatingAccents: Product[];
  categories: ProductCategory[];
  totalProducts: number;
  bounceKey: number;
  onSurpriseMe: () => void;
  onJumpToProduct: (product: Product) => void;
}

export default function HeroSpotlight({
  featuredProduct,
  floatingAccents,
  categories,
  totalProducts,
  bounceKey,
  onSurpriseMe,
  onJumpToProduct,
}: HeroSpotlightProps) {
  const floatClasses = [styles.floatingOne, styles.floatingTwo, styles.floatingThree];

  return (
    <section className={styles.hero} aria-label="Discover 51 Rainbow treats">
      <div className={styles.heroInner}>
        {/* Left: Playful Headline + Real Story + Surprise & Jump Actions */}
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
            Handcrafted with 100% pure milk, fresh fruits, and artisan recipes. Tap a flavour or
            spin the spotlight for your next sweet pick.
          </p>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.surpriseBtn}
              onClick={onSurpriseMe}
            >
              <span aria-hidden="true">✦</span> Surprise me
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

        {/* Right: Large Spotlight Product on Soft Organic Shape + 3 Gentle Floaters */}
        <div className={styles.heroStageCol}>
          <div className={styles.organicStage}>
            <div className={styles.organicBlob} aria-hidden="true" />

            {floatingAccents.slice(0, 3).map((accent, idx) => (
              <div
                key={accent.id}
                className={`${styles.floatingMini} ${floatClasses[idx] ?? ''}`}
                aria-hidden="true"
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
              </div>
            ))}

            <div key={bounceKey} className={`${styles.spotlightFrame} ${styles.spotlightBounce}`}>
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
            <div key={dupIdx} className={styles.ribbonGroup}>
              {categories.map((cat) => (
                <span key={`${dupIdx}-${cat.slug}`} className={styles.ribbonItem}>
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
