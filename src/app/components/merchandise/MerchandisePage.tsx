"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  merchandiseItems,
  type MerchandiseCategory,
  type MerchandiseItem,
} from "@/app/content/merchandise-data";
import {
  MAX_CART_QTY,
  MIN_CART_QTY,
  formatInr,
  useCart,
} from "./CartContext";
import styles from "./MerchandisePage.module.css";

const filters: Array<"All" | MerchandiseCategory> = [
  "All",
  "Apparel",
  "Bags",
  "Drinkware",
  "Stationery",
  "Accessories",
  "Gifts",
];

function MerchandiseCardControls({ item }: { item: MerchandiseItem }) {
  const { getQty, add, setQty, remove } = useCart();
  const [localQty, setLocalQty] = useState(1);

  const cartQty = getQty(item.id);
  const inCart = cartQty > 0;
  const displayedQty = inCart ? cartQty : localQty;

  const handleDecrease = () => {
    if (inCart) {
      if (cartQty > MIN_CART_QTY) {
        setQty(item.id, cartQty - 1);
      }
    } else {
      setLocalQty((q) => Math.max(MIN_CART_QTY, q - 1));
    }
  };

  const handleIncrease = () => {
    if (inCart) {
      if (cartQty < MAX_CART_QTY) {
        setQty(item.id, cartQty + 1);
      }
    } else {
      setLocalQty((q) => Math.min(MAX_CART_QTY, q + 1));
    }
  };

  const handleAdd = () => {
    if (inCart) return;
    add(item.id, localQty);
    setLocalQty(1);
  };

  return (
    <div className={styles.cardControls}>
      <div className={styles.stepper} role="group" aria-label={`Quantity for ${item.name}`}>
        <button
          type="button"
          className={styles.stepperBtn}
          onClick={handleDecrease}
          disabled={displayedQty <= MIN_CART_QTY}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          −
        </button>
        <span className={styles.stepperValue} aria-live="polite">
          {displayedQty}
        </span>
        <button
          type="button"
          className={styles.stepperBtn}
          onClick={handleIncrease}
          disabled={displayedQty >= MAX_CART_QTY}
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
      </div>

      <button
        type="button"
        className={`${styles.addBtn} ${inCart ? styles.addBtnInCart : ""}`}
        onClick={handleAdd}
        aria-label={inCart ? `${item.name} is in cart` : `Add ${item.name} to cart`}
        aria-pressed={inCart}
      >
        {inCart ? "In cart ✓" : "Add to cart"}
      </button>

      {inCart && (
        <button
          type="button"
          className={styles.removeLink}
          onClick={() => {
            remove(item.id);
            setLocalQty(1);
          }}
          aria-label={`Remove ${item.name} from cart`}
        >
          Remove
        </button>
      )}
    </div>
  );
}

export default function MerchandisePage() {
  const [activeFilter, setActiveFilter] = useState<"All" | MerchandiseCategory>(
    "All"
  );
  const { hasHydrated, totalItems, totalPrice, hasStartingPrice } = useCart();

  const visibleItems =
    activeFilter === "All"
      ? merchandiseItems
      : merchandiseItems.filter((item) => item.category === activeFilter);

  const showStickyBar = hasHydrated && totalItems > 0;

  return (
    <main
      className={`${styles.page} ${showStickyBar ? styles.pageWithStickyBar : ""}`}
    >
      <header className={styles.hero}>
        <p className={styles.eyebrow}>51 Rainbow Merchandise</p>
        <h1>Take a little Rainbow with you.</h1>
        <p className={styles.intro}>
          Everyday essentials and keepsakes made to bring a little joy wherever
          you go.
        </p>
        <p className={styles.priceNote}>Suggested retail prices · India · INR</p>
      </header>

      <section className={styles.catalog} aria-label="Merchandise catalog">
        <div className={styles.toolbar}>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filter merchandise by category"
          >
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`${styles.filter} ${
                  activeFilter === filter ? styles.filterActive : ""
                }`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className={styles.resultCount} aria-live="polite">
            {visibleItems.length} {visibleItems.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className={styles.grid}>
          {visibleItems.map((item) => (
            <article className={styles.product} key={item.id}>
              <div className={styles.imageFrame}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 700px) 30vw, (max-width: 1000px) 30vw, 25vw"
                  className={styles.image}
                />
              </div>
              <h2>{item.name}</h2>
              <p className={styles.price}>{item.price}</p>
              <MerchandiseCardControls item={item} />
            </article>
          ))}
        </div>
      </section>

      {showStickyBar && (
        <div className={styles.stickyCartWrap} role="region" aria-label="Cart summary">
          <div className={styles.stickyCartBar}>
            <p className={styles.stickyCartSummary}>
              <strong>
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </strong>
              <span aria-hidden="true"> · </span>
              <span className={styles.stickyCartPrice}>
                {formatInr(totalPrice, hasStartingPrice)}
              </span>
            </p>
            <Link href="/merchandise/checkout" className={styles.stickyCheckoutBtn}>
              Checkout <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
