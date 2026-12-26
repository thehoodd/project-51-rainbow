'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Product } from '@/data/products';
import { ProductCategory } from '@/data/categories';
import { matchesMood, MoodId } from '../moodUtils';
import HeroSpotlight from './HeroSpotlight';
import MoodPickerBar from './MoodPickerBar';
import CategoryStickyBar, { CategoryThumbItem } from './CategoryStickyBar';
import CategoryProductSection from './CategoryProductSection';
import ProductQuickView from './ProductQuickView';
import MyPicksModal from './MyPicksModal';
import WaveDivider from './WaveDivider';
import styles from '../ProductsV2.module.css';

const FAVS_STORAGE_KEY = '51r-v2-favs';
const SPIN_STEP_DELAYS = [40, 45, 55, 65, 80, 100, 125, 160, 210];

export interface CategoryGroup {
  category: ProductCategory;
  products: Product[];
  tintBg: string;
  archFillColor: string;
}

export interface ProductsV2ClientProps {
  groups: CategoryGroup[];
  allProducts: Product[];
  initialSpotlight: Product;
  floatingAccents: Product[];
}

function readStoredFavs(validIds: Set<string>): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed.filter(
      (id): id is string =>
        typeof id === 'string' && validIds.has(id) && !seen.has(id) && Boolean(seen.add(id))
    );
  } catch {
    return [];
  }
}

function writeStoredFavs(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-mode restriction
  }
}

export default function ProductsV2Client({
  groups,
  allProducts,
  initialSpotlight,
  floatingAccents,
}: ProductsV2ClientProps) {
  const [spotlightProduct, setSpotlightProduct] = useState<Product>(initialSpotlight);
  const [preloadSpinProduct, setPreloadSpinProduct] = useState<Product | null>(null);
  const [bounceKey, setBounceKey] = useState(0);
  const [sprinkleKey, setSprinkleKey] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const [activeSlug, setActiveSlug] = useState<string>(groups[0]?.category.slug ?? 'scoop');
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>({});
  const [initialLimit, setInitialLimit] = useState(8);
  const [highlightProductId, setHighlightProductId] = useState<string | null>(null);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);
  const [recentPopId, setRecentPopId] = useState<string | null>(null);
  const [isPicksOpen, setIsPicksOpen] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const myPicksBtnRef = useRef<HTMLButtonElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const spinTimersRef = useRef<number[]>([]);
  const popTimerRef = useRef<number | null>(null);

  const validProductIds = useMemo(
    () => new Set(allProducts.map((p) => p.id)),
    [allProducts]
  );

  // Load saved favourites after mount to avoid hydration mismatches & sync across tabs
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavouriteIds(readStoredFavs(validProductIds));

    const handleStorage = (e: StorageEvent) => {
      if (e.key === FAVS_STORAGE_KEY) {
        setFavouriteIds(readStoredFavs(validProductIds));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [validProductIds]);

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

  // Scroll progress bar & Back to top button visibility (throttled by rAF)
  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const y = window.scrollY;
        setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
        setShowFloatingDock(y > 280);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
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
  }, [searchQuery, selectedMood]);

  const clearSpinTimers = useCallback(() => {
    spinTimersRef.current.forEach((id) => window.clearTimeout(id));
    spinTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearSpinTimers();
      if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
      if (popTimerRef.current !== null) window.clearTimeout(popTimerRef.current);
    };
  }, [clearSpinTimers]);

  const thumbItems: CategoryThumbItem[] = useMemo(
    () =>
      groups.map(({ category, products }) => ({
        category,
        thumbImage: products[0]?.image ?? category.composition,
      })),
    [groups]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = normalizedQuery.length > 0 || selectedMood !== null;

  const filteredGroups = useMemo(() => {
    if (!isFiltered) return groups;
    return groups
      .map((group) => ({
        ...group,
        products: group.products.filter(
          (p) =>
            matchesMood(p, selectedMood) &&
            (normalizedQuery.length === 0 ||
              p.name.toLowerCase().includes(normalizedQuery))
        ),
      }))
      .filter((group) => group.products.length > 0);
  }, [groups, isFiltered, selectedMood, normalizedQuery]);

  const matchedCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.products.length, 0),
    [filteredGroups]
  );

  const categories = useMemo(() => groups.map((g) => g.category), [groups]);

  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);
  const favouriteProducts = useMemo(
    () =>
      favouriteIds
        .map((id) => allProducts.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [favouriteIds, allProducts]
  );

  const handleToggleFavourite = useCallback((productId: string) => {
    setFavouriteIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      writeStoredFavs(next);
      if (!exists) {
        setRecentPopId(productId);
        if (popTimerRef.current !== null) window.clearTimeout(popTimerRef.current);
        popTimerRef.current = window.setTimeout(() => setRecentPopId(null), 350);
      }
      return next;
    });
  }, []);

  const handleFlavourSpin = useCallback(() => {
    if (allProducts.length === 0) return;
    clearSpinTimers();

    const pool =
      allProducts.length > 1
        ? allProducts.filter((p) => p.id !== spotlightProduct.id)
        : allProducts;
    const finalPick = pool[Math.floor(Math.random() * pool.length)];

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsSpinning(false);
      setPreloadSpinProduct(null);
      setSpotlightProduct(finalPick);
      return;
    }

    // Build stepped quick-to-slow sequence synchronously (~880ms total, < 1.5s)
    // Prefer lighter floatingAccents + category heads for crisp intermediate flicks,
    // while preloading the exact final random pick in the background during the spin.
    const quickPool = [
      ...floatingAccents,
      ...groups.map((g) => g.products[0]).filter((p): p is Product => Boolean(p)),
    ];
    const flickFrames: Product[] = [];
    let lastId = spotlightProduct.id;
    for (let i = 0; i < SPIN_STEP_DELAYS.length - 1; i++) {
      const candidates = quickPool.filter((p) => p.id !== lastId && p.id !== finalPick.id);
      const source = candidates.length > 0 ? candidates : allProducts;
      const pick = source[Math.floor(Math.random() * source.length)] ?? finalPick;
      flickFrames.push(pick);
      lastId = pick.id;
    }
    flickFrames.push(finalPick);

    setPreloadSpinProduct(finalPick);
    setIsSpinning(true);
    let elapsed = 0;
    SPIN_STEP_DELAYS.forEach((stepDelay, idx) => {
      elapsed += stepDelay;
      const timerId = window.setTimeout(() => {
        const frameProduct = flickFrames[idx];
        setSpotlightProduct(frameProduct);
        if (idx === SPIN_STEP_DELAYS.length - 1) {
          setIsSpinning(false);
          setPreloadSpinProduct(null);
          setBounceKey((k) => k + 1);
          setSprinkleKey((k) => k + 1);
        }
      }, elapsed);
      spinTimersRef.current.push(timerId);
    });
  }, [allProducts, groups, floatingAccents, spotlightProduct.id, clearSpinTimers]);

  const handlePickFloating = useCallback(
    (accent: Product) => {
      clearSpinTimers();
      setIsSpinning(false);
      setSpotlightProduct(accent);
      setBounceKey((k) => k + 1);
    },
    [clearSpinTimers]
  );

  const handleSelectCategory = (slug: string) => {
    setActiveSlug(slug);
    const el = document.getElementById(`v2-cat-${slug}`);
    if (!el) return;

    const pageEl = el.closest('[data-v2-page]') as HTMLElement | null;
    const rawOffset = pageEl
      ? parseFloat(pageEl.style.getPropertyValue('--v2-sticky-bottom'))
      : NaN;
    const barOffset = Number.isFinite(rawOffset) ? rawOffset : 185;
    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - barOffset + 2
    );
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedMood(null);
    setSearchQuery('');
  };

  const handleJumpToProduct = (target: Product) => {
    if (selectedMood || searchQuery) {
      setSelectedMood(null);
      setSearchQuery('');
    }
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

  const handleOpenQuickView = (product: Product, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = useCallback(() => {
    setQuickViewProduct(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleOpenQuickViewFromPicks = (product: Product) => {
    setIsPicksOpen(false);
    lastTriggerRef.current = myPicksBtnRef.current;
    setQuickViewProduct(product);
  };

  const spotlightStageTint = useMemo(() => {
    return (
      groups.find((g) => g.category.slug === spotlightProduct.categorySlug)?.archFillColor ??
      '#FCE3D2'
    );
  }, [groups, spotlightProduct.categorySlug]);

  const quickViewGroup = useMemo(() => {
    if (!quickViewProduct) return null;
    return groups.find((g) => g.category.slug === quickViewProduct.categorySlug) ?? null;
  }, [quickViewProduct, groups]);

  return (
    <div data-v2-page="" className={styles.pageInner}>
      <HeroSpotlight
        featuredProduct={spotlightProduct}
        preloadSpinProduct={preloadSpinProduct}
        stageTint={spotlightStageTint}
        floatingAccents={floatingAccents}
        categories={categories}
        totalProducts={allProducts.length}
        bounceKey={bounceKey}
        sprinkleKey={sprinkleKey}
        isSpinning={isSpinning}
        onFlavourSpin={handleFlavourSpin}
        onPickFloating={handlePickFloating}
        onJumpToProduct={handleJumpToProduct}
      />

      <MoodPickerBar
        selectedMood={selectedMood}
        hasActiveFilter={isFiltered}
        matchCount={matchedCount}
        totalCount={allProducts.length}
        onSelectMood={setSelectedMood}
        onResetFilters={handleResetFilters}
      />

      <CategoryStickyBar
        items={thumbItems}
        activeSlug={activeSlug}
        searchQuery={searchQuery}
        totalProducts={allProducts.length}
        scrollProgress={scrollProgress}
        onSelectCategory={handleSelectCategory}
        onSearchChange={setSearchQuery}
      />

      <div className={styles.catalogOuter}>
        {filteredGroups.length > 0 ? (
          filteredGroups.map((group, idx) => {
            const prevColor =
              idx === 0 ? '#FFFCEE' : filteredGroups[idx - 1].tintBg;
            const isLast = idx === filteredGroups.length - 1;
            return (
              <React.Fragment key={group.category.slug}>
                <WaveDivider
                  topColor={prevColor}
                  bottomColor={group.tintBg}
                  flip={idx % 2 === 1}
                />
                <CategoryProductSection
                  category={group.category}
                  products={group.products}
                  tintBg={group.tintBg}
                  archFillColor={group.archFillColor}
                  initialCount={initialLimit}
                  isExpanded={Boolean(expandedSlugs[group.category.slug])}
                  isFiltered={isFiltered}
                  highlightProductId={highlightProductId}
                  favouriteSet={favouriteSet}
                  recentPopId={recentPopId}
                  onToggleExpand={handleToggleExpand}
                  onOpenQuickView={handleOpenQuickView}
                  onToggleFavourite={handleToggleFavourite}
                />
                {isLast && (
                  <WaveDivider
                    topColor={group.tintBg}
                    bottomColor="#FFFCEE"
                    flip={idx % 2 === 0}
                  />
                )}
              </React.Fragment>
            );
          })
        ) : (
          <div className={styles.emptySearchWrap}>
            <div className={styles.emptySearch} role="status">
              <h2 className={styles.emptyTitle}>No treats matched your pick</h2>
              <p className={styles.emptyDesc}>
                Try another mood chip or search word like Kesar, Mango, Chocolate, or Kaju.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className={styles.showToggleBtn}
              >
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Non-overlapping Floating Action Dock (visible once scrolled past hero) */}
      {showFloatingDock && !quickViewProduct && !isPicksOpen && (
        <div className={styles.floatingDock} aria-label="Quick actions">
          <button
            ref={myPicksBtnRef}
            type="button"
            onClick={() => setIsPicksOpen(true)}
            className={styles.myPicksFloatingBtn}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill={favouriteIds.length > 0 ? '#F1592B' : 'none'}
              stroke="#F1592B"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>My picks</span>
            <span className={styles.myPicksCount}>{favouriteIds.length}</span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={styles.backToTopBtn}
            aria-label="Back to top"
          >
            <span aria-hidden="true">↑</span>
            <span className={styles.backToTopLabel}>Back to top</span>
          </button>
        </div>
      )}

      <ProductQuickView
        product={quickViewProduct}
        categoryProducts={quickViewGroup?.products ?? []}
        categorySubtitle={quickViewGroup?.category.subtitle ?? ''}
        archFillColor={quickViewGroup?.archFillColor ?? '#FCE3D2'}
        isFavourite={quickViewProduct ? favouriteSet.has(quickViewProduct.id) : false}
        onClose={handleCloseQuickView}
        onSelectProduct={setQuickViewProduct}
        onToggleFavourite={handleToggleFavourite}
      />

      <MyPicksModal
        isOpen={isPicksOpen}
        picks={favouriteProducts}
        onClose={() => {
          setIsPicksOpen(false);
          window.requestAnimationFrame(() => myPicksBtnRef.current?.focus());
        }}
        onRemovePick={handleToggleFavourite}
        onInspectProduct={handleOpenQuickViewFromPicks}
      />
    </div>
  );
}
