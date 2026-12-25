'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import HeroSpotlight from './HeroSpotlight';
import CategoryStickyBar, { CategoryThumbItem } from './CategoryStickyBar';
import CategoryProductSection from './CategoryProductSection';
import ProductQuickView from './ProductQuickView';
import styles from '../ProductsV2.module.css';

export interface CategoryGroup {
  category: ProductCategory;
  products: Product[];
  tintBg: string;
}

export interface ProductsV2ClientProps {
  groups: CategoryGroup[];
  allProducts: Product[];
  initialSpotlight: Product;
  floatingAccents: Product[];
}

export default function ProductsV2Client({
  groups,
  allProducts,
  initialSpotlight,
  floatingAccents,
}: ProductsV2ClientProps) {
  const [spotlightProduct, setSpotlightProduct] = useState<Product>(initialSpotlight);
  const [bounceKey, setBounceKey] = useState(0);
  const [activeSlug, setActiveSlug] = useState<string>(groups[0]?.category.slug ?? 'scoop');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});
  const [initialLimit, setInitialLimit] = useState(8);
  const [highlightProductId, setHighlightProductId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  // Match 2 rows across breakpoints: 4x2 = 8 desktop, 3x2 = 6 tablet, 2x2 = 4 mobile
  useEffect(() => {
    const computeLimit = () => {
      if (window.innerWidth <= 600) return 4;
      if (window.innerWidth <= 1024) return 6;
      return 8;
    };

    const update = () => setInitialLimit(computeLimit());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Scroll-spy for sticky category bar highlight
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-category-section]')
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const slug = visible[0].target.getAttribute('data-category-section');
          if (slug) setActiveSlug(slug);
        }
      },
      {
        rootMargin: '-220px 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [searchQuery]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const thumbItems: CategoryThumbItem[] = useMemo(
    () =>
      groups.map(({ category, products }) => ({
        category,
        thumbImage: products[0]?.image ?? category.composition,
      })),
    [groups]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredGroups = useMemo(() => {
    if (!isSearching) return groups;
    return groups
      .map((group) => ({
        ...group,
        products: group.products.filter((p) =>
          p.name.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((group) => group.products.length > 0);
  }, [groups, isSearching, normalizedQuery]);

  const categories = useMemo(() => groups.map((g) => g.category), [groups]);

  const handleSurpriseMe = () => {
    if (allProducts.length === 0) return;
    const pool =
      allProducts.length > 1
        ? allProducts.filter((p) => p.id !== spotlightProduct.id)
        : allProducts;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setSpotlightProduct(next);
    setBounceKey((prev) => prev + 1);
  };

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    const el = document.getElementById(`v2-cat-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToProduct = (target: Product) => {
    if (searchQuery) setSearchQuery('');
    setActiveSlug(target.categorySlug);
    setExpandedSlugs((prev) => ({ ...prev, [target.categorySlug]: true }));

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const cardBtn = document.querySelector<HTMLButtonElement>(
          `[data-product-card-id="${target.id}"]`
        );
        if (cardBtn) {
          cardBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          cardBtn.focus({ preventScroll: true });
          setHighlightProductId(target.id);
          if (highlightTimerRef.current !== null) {
            window.clearTimeout(highlightTimerRef.current);
          }
          highlightTimerRef.current = window.setTimeout(() => {
            setHighlightProductId(null);
          }, 1500);
        } else {
          const sec = document.getElementById(`v2-cat-${target.categorySlug}`);
          sec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const handleToggleExpand = (slug: string, sectionEl: HTMLElement | null) => {
    setExpandedSlugs((prev) => {
      const nextExpanded = !prev[slug];
      if (!nextExpanded && sectionEl) {
        window.requestAnimationFrame(() => {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      return { ...prev, [slug]: nextExpanded };
    });
  };

  const handleOpenQuickView = (product: Product, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = useCallback(() => {
    setQuickViewProduct(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const quickViewCategorySubtitle = useMemo(() => {
    if (!quickViewProduct) return '';
    return (
      groups.find((g) => g.category.slug === quickViewProduct.categorySlug)?.category
        .subtitle ?? ''
    );
  }, [quickViewProduct, groups]);

  return (
    <>
      <HeroSpotlight
        featuredProduct={spotlightProduct}
        floatingAccents={floatingAccents}
        categories={categories}
        totalProducts={allProducts.length}
        bounceKey={bounceKey}
        onSurpriseMe={handleSurpriseMe}
        onJumpToProduct={handleJumpToProduct}
      />

      <CategoryStickyBar
        items={thumbItems}
        activeSlug={activeSlug}
        searchQuery={searchQuery}
        totalProducts={allProducts.length}
        onSelectCategory={handleSelectCategory}
        onSearchChange={setSearchQuery}
      />

      <div className={styles.catalogContainer}>
        {filteredGroups.length > 0 ? (
          filteredGroups.map(({ category, products, tintBg }) => (
            <CategoryProductSection
              key={category.slug}
              category={category}
              products={products}
              tintBg={tintBg}
              initialCount={initialLimit}
              isExpanded={Boolean(expandedSlugs[category.slug])}
              isSearching={isSearching}
              highlightProductId={highlightProductId}
              onToggleExpand={handleToggleExpand}
              onOpenQuickView={handleOpenQuickView}
            />
          ))
        ) : (
          <div className={styles.emptySearch} role="status">
            <h2 className={styles.emptyTitle}>No treats matched &ldquo;{searchQuery}&rdquo;</h2>
            <p className={styles.emptyDesc}>
              Try another flavour name like Kesar Pista, Falooda, Brownie, or Mango.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className={styles.showToggleBtn}
            >
              Show all {allProducts.length} flavours
            </button>
          </div>
        )}
      </div>

      <ProductQuickView
        product={quickViewProduct}
        categorySubtitle={quickViewCategorySubtitle}
        onClose={handleCloseQuickView}
      />
    </>
  );
}
