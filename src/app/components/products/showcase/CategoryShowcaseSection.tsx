"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCategory } from "@/data/categories";
import CategoryOrbitLabel from "./CategoryOrbitLabel";

/**
 * Curated category keywords for Concept C Curved Orbit Typography.
 * Each collection features 4 distinct, handcrafted dessert descriptors
 * separated by brand-orange diamonds (◆) following the capsule curvature.
 */
const CATEGORY_ORBIT_KEYWORDS: Record<string, string[]> = {
  scoop: ["PISTACHIO", "VANILLA", "STRAWBERRY", "DRYFRUIT"],
  falooda: ["ROSE", "SAFFRON", "VERMICELLI", "PISTACHIO"],
  thickshakes: ["CHOCOLATE", "COCOA", "FUDGE", "CARAMEL"],
  sundaes: ["BROWNIE", "COCOA", "INDULGENCE", "CREAM"],
  cakes: ["LAYERED", "CELEBRATION", "CRUNCH", "RICH SPONGE"],
  waffles: ["BELGIAN", "CHOCOLATE", "CARAMEL", "FRESH CREAM"],
  "brownie-desserts": ["WARM FUDGE", "WALNUTS", "GOOEY", "BELGIAN COCOA"],
  coco: ["RICH COCOA", "CHILLED", "CHOCOLATE SHAVINGS", "VELVET"],
  smoothies: ["REAL BERRIES", "MANGO PULP", "CHILLED", "FRESH BLEND"],
  "fresh-cream": ["FRESH STRAWBERRY", "SITAPHAL", "WHIPPED CREAM", "NATURAL"],
  milkshakes: ["CREAMY", "CLASSIC SHAKE", "REAL ICE CREAM", "CHILLED"],
  "live-ice-cream": ["COLD STONE", "HAND CRAFTED", "MIX-INS", "ARTISANAL"],
  "party-tubs": ["FAMILY SHARE", "750ML TUBS", "PURE MILK", "CELEBRATION"],
};

const DEFAULT_ORBIT_KEYWORDS = ["HANDCRAFTED", "ARTISANAL", "REAL MILK", "PURE JOY"];

interface CategoryShowcaseSectionProps {
  category: ProductCategory;
  index: number;
  totalCategories: number;
}

export default function CategoryShowcaseSection({
  category,
  index,
  totalCategories,
}: CategoryShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Even index = Image Left, Text Right (Category 01, 03, 05...)
  // Odd index = Text Left, Image Right (Category 02, 04, 06...)
  const isImageLeft = index % 2 === 0;
  const orientationClass = isImageLeft ? "capsule--left" : "capsule--right";

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "60px 0px",
        threshold: 0.08,
      }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  const bannerSrc = category.bannerImage || category.composition;
  const keywords = CATEGORY_ORBIT_KEYWORDS[category.slug] || DEFAULT_ORBIT_KEYWORDS;

  return (
    <section
      ref={sectionRef}
      id={`category-${category.slug}`}
      className={`editorial-showcase-section ${orientationClass} ${
        isVisible ? "is-visible" : ""
      }`}
      aria-label={`${category.name} collection`}
    >
      <div
        className={`editorial-showcase-row ${orientationClass} ${
          isImageLeft
            ? "editorial-showcase-row--image-left"
            : "editorial-showcase-row--image-right"
        }`}
      >
        {/* ===============================================================
            CONCEPT A + CONCEPT C: Full-Bleed Flat Edge + Inward Facing Curve
            =============================================================== */}
        <div
          className={`category-capsule-container ${orientationClass} ${
            isImageLeft
              ? "category-capsule-container--left"
              : "category-capsule-container--right"
          }`}
        >
          {/* Concept C: Floating Curved Orbit Typography (Measured Arc + Straight SVG) */}
          <CategoryOrbitLabel
            slug={category.slug}
            keywords={keywords}
            isImageLeft={isImageLeft}
            frameRef={frameRef}
          />

          {/* Concept A: Inward-Facing Curved Capsule Frame (Flat Outer Edge) */}
          <div
            ref={frameRef}
            className={`category-capsule-frame ${orientationClass} ${
              isImageLeft
                ? "category-capsule-frame--left"
                : "category-capsule-frame--right"
            }`}
          >
            <div className="category-capsule-inner">
              <Image
                src={bannerSrc}
                alt={`${category.name} — ${category.subtitle}`}
                width={2172}
                height={724}
                priority={index <= 1}
                loading={index <= 1 ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 920px"
                className="category-capsule-img"
              />
              <div className="category-capsule-overlay" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* ===============================================================
            EDITORIAL TEXT & ACTION COLUMN
            =============================================================== */}
        <div
          className={`editorial-text-col ${orientationClass} ${
            isImageLeft
              ? "editorial-text-col--right"
              : "editorial-text-col--left"
          }`}
        >
          <div className="editorial-text-content">
            {/* Category Eyebrow / Label */}
            <div className="editorial-label-wrapper">
              <span className="editorial-tagline">
                {category.tagline || "Handcrafted Special"}
              </span>
            </div>

            {/* Category Heading in Recoleta Display Serif */}
            <h2 className="editorial-category-title">{category.name}</h2>

            {/* Short Category Narrative Description */}
            <p className="editorial-category-desc">{category.subtitle}</p>

            {/* Explore Collection Button (Only interactive element on hover) */}
            <div className="editorial-cta-wrap">
              <Link
                href={`/products/${category.slug}`}
                className="editorial-explore-btn"
                aria-label={`Explore ${category.name} Collection`}
              >
                <span>EXPLORE COLLECTION</span>
                <span className="editorial-btn-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
