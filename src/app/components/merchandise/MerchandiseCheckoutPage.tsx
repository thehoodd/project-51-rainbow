"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import {
  buildWhatsAppTextUrl,
  openWhatsApp,
  sanitizeInput,
  validateIndianMobilePhone,
} from "@/app/components/contact/whatsapp";
import {
  MAX_CART_QTY,
  MIN_CART_QTY,
  formatInr,
  useCart,
} from "./CartContext";
import styles from "./MerchandiseCheckoutPage.module.css";

interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  note: string;
}

type CheckoutFormErrors = Partial<Record<keyof CheckoutFormData, string>>;

const INITIAL_FORM: CheckoutFormData = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  note: "",
};

export default function MerchandiseCheckoutPage() {
  const {
    detailedItems,
    hasHydrated,
    totalItems,
    totalPrice,
    hasStartingPrice,
    setQty,
    remove,
    clear,
  } = useCart();

  const [formData, setFormData] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [confirmedUrl, setConfirmedUrl] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof CheckoutFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): CheckoutFormErrors => {
    const nextErrors: CheckoutFormErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    const trimmedPhone = formData.phone.trim();
    if (!trimmedPhone) {
      nextErrors.phone = "Phone number is required.";
    } else if (!validateIndianMobilePhone(trimmedPhone)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }
    if (!formData.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }
    if (!formData.city.trim()) {
      nextErrors.city = "City is required.";
    }
    return nextErrors;
  };

  const buildOrderMessage = (): string => {
    const itemLines = detailedItems.map((entry, idx) => {
      const lineStr = formatInr(
        entry.lineTotal,
        Boolean(entry.product.isStartingPrice)
      );
      return `${idx + 1}. ${entry.product.name} × ${entry.qty} = ${lineStr}`;
    });

    const subtotalStr = formatInr(totalPrice, hasStartingPrice);
    const lines: string[] = [
      "*New Merchandise Order — 51 Rainbow*",
      "",
      ...itemLines,
      "",
      `*Subtotal:* ${subtotalStr}`,
    ];

    if (hasStartingPrice) {
      lines.push("Gift card value to be confirmed");
    }

    const cleanName = sanitizeInput(formData.fullName);
    const cleanPhone = sanitizeInput(formData.phone);
    const cleanAddress = sanitizeInput(formData.address);
    const cleanCity = sanitizeInput(formData.city);
    const cleanNote = sanitizeInput(formData.note);

    lines.push(
      "",
      `*Name:* ${cleanName}`,
      `*Phone:* ${cleanPhone}`,
      `*Address:* ${cleanAddress}, ${cleanCity}`
    );

    if (cleanNote) {
      lines.push(`*Note:* ${cleanNote}`);
    }

    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = buildOrderMessage();
    const url = buildWhatsAppTextUrl(message);
    setConfirmedUrl(url);
    openWhatsApp(url);
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>51 Rainbow Merchandise</p>
          <h1 className={styles.title}>Your Cart &amp; Checkout</h1>
          <p className={styles.subtitle}>
            Review your selected keepsakes and send your order directly on WhatsApp.
          </p>
        </header>

        {!hasHydrated ? (
          <div className={styles.emptyCard} role="status" aria-live="polite">
            <p className={styles.emptyText}>Loading your cart…</p>
          </div>
        ) : detailedItems.length === 0 ? (
          <section className={styles.emptyCard} aria-label="Empty cart">
            <h2 className={styles.emptyTitle}>Your cart is empty</h2>
            <p className={styles.emptyText}>
              Looks like you haven&apos;t added any 51 Rainbow merchandise yet.
            </p>
            <Link href="/merchandise" className={styles.exploreBtn}>
              Explore Merchandise <span aria-hidden="true">→</span>
            </Link>
          </section>
        ) : (
          <div className={styles.checkoutGrid}>
            {/* Left Column: Cart Items */}
            <section className={styles.cartCard} aria-label="Cart items">
              <div className={styles.cardHeader}>
                <h2 className={styles.sectionTitle}>
                  Order Items ({totalItems})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    clear();
                    setConfirmedUrl("");
                  }}
                  className={styles.clearBtn}
                >
                  Clear cart
                </button>
              </div>

              <ul className={styles.itemList}>
                {detailedItems.map((entry) => {
                  const unitPriceDisplay = entry.product.isStartingPrice
                    ? formatInr(entry.product.priceValue, true)
                    : entry.product.price;
                  const lineTotalDisplay = formatInr(
                    entry.lineTotal,
                    Boolean(entry.product.isStartingPrice)
                  );

                  return (
                    <li key={entry.id} className={styles.itemRow}>
                      <div className={styles.thumbFrame}>
                        <Image
                          src={entry.product.image}
                          alt={entry.product.name}
                          fill
                          sizes="72px"
                          className={styles.thumbImg}
                        />
                      </div>

                      <div className={styles.itemInfo}>
                        <h3 className={styles.itemName}>{entry.product.name}</h3>
                        <p className={styles.unitPrice}>
                          Unit price: {unitPriceDisplay}
                        </p>

                        <div className={styles.itemControls}>
                          <div
                            className={styles.stepper}
                            role="group"
                            aria-label={`Quantity for ${entry.product.name}`}
                          >
                            <button
                              type="button"
                              className={styles.stepperBtn}
                              onClick={() =>
                                setQty(entry.id, Math.max(MIN_CART_QTY, entry.qty - 1))
                              }
                              disabled={entry.qty <= MIN_CART_QTY}
                              aria-label={`Decrease quantity of ${entry.product.name}`}
                            >
                              −
                            </button>
                            <span className={styles.stepperValue} aria-live="polite">
                              {entry.qty}
                            </span>
                            <button
                              type="button"
                              className={styles.stepperBtn}
                              onClick={() =>
                                setQty(entry.id, Math.min(MAX_CART_QTY, entry.qty + 1))
                              }
                              disabled={entry.qty >= MAX_CART_QTY}
                              aria-label={`Increase quantity of ${entry.product.name}`}
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className={styles.removeBtn}
                            onClick={() => remove(entry.id)}
                            aria-label={`Remove ${entry.product.name} from cart`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className={styles.lineTotalCol}>
                        <span className={styles.lineTotal}>{lineTotalDisplay}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.subtotalRow}>
                <span className={styles.subtotalLabel}>Subtotal</span>
                <span className={styles.subtotalValue}>
                  {formatInr(totalPrice, hasStartingPrice)}
                </span>
              </div>

              {hasStartingPrice && (
                <p className={styles.giftCardNote}>
                  * Gift card value will be confirmed with you on WhatsApp.
                </p>
              )}

              <div className={styles.backLinkWrap}>
                <Link href="/merchandise" className={styles.backLink}>
                  ← Continue browsing merchandise
                </Link>
              </div>
            </section>

            {/* Right Column: Customer Details & WhatsApp Order */}
            <section className={styles.formCard} aria-label="Customer details">
              {confirmedUrl ? (
                <div className={styles.confirmBox} role="status" aria-live="polite">
                  <div className={styles.confirmBadge} aria-hidden="true">
                    ✓
                  </div>
                  <h2 className={styles.confirmTitle}>
                    Your order is ready in WhatsApp — just hit send!
                  </h2>
                  <p className={styles.confirmText}>
                    If WhatsApp didn&apos;t open automatically, use the button below to launch your formatted order.
                  </p>
                  <div className={styles.confirmActions}>
                    <a
                      href={confirmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.submitBtn}
                    >
                      Open WhatsApp Again
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setConfirmedUrl("");
                      }}
                      className={styles.secondaryBtn}
                    >
                      Clear cart
                    </button>
                    <Link href="/merchandise" className={styles.backLink}>
                      Back to Merchandise
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className={styles.form}>
                  <h2 className={styles.sectionTitle}>Delivery Details</h2>

                  <div className={styles.field}>
                    <label htmlFor="checkout-fullName" className={styles.label}>
                      Full Name <span className={styles.required} aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Aarav Patel"
                      autoComplete="name"
                      required
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? "checkout-fullName-err" : undefined}
                      className={`${styles.input} ${errors.fullName ? styles.inputError : ""}`}
                    />
                    {errors.fullName && (
                      <p id="checkout-fullName-err" className={styles.errorText} role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="checkout-phone" className={styles.label}>
                      Phone <span className={styles.required} aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      required
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "checkout-phone-err" : undefined}
                      className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
                    />
                    {errors.phone && (
                      <p id="checkout-phone-err" className={styles.errorText} role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="checkout-address" className={styles.label}>
                      Delivery Address <span className={styles.required} aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House / Flat No., Street, Area"
                      autoComplete="street-address"
                      required
                      aria-invalid={!!errors.address}
                      aria-describedby={errors.address ? "checkout-address-err" : undefined}
                      className={`${styles.input} ${styles.textarea} ${errors.address ? styles.inputError : ""}`}
                    />
                    {errors.address && (
                      <p id="checkout-address-err" className={styles.errorText} role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="checkout-city" className={styles.label}>
                      City <span className={styles.required} aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Surat"
                      autoComplete="address-level2"
                      required
                      aria-invalid={!!errors.city}
                      aria-describedby={errors.city ? "checkout-city-err" : undefined}
                      className={`${styles.input} ${errors.city ? styles.inputError : ""}`}
                    />
                    {errors.city && (
                      <p id="checkout-city-err" className={styles.errorText} role="alert">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="checkout-note" className={styles.label}>
                      Note <span className={styles.optionalTag}>(optional)</span>
                    </label>
                    <textarea
                      id="checkout-note"
                      name="note"
                      rows={2}
                      value={formData.note}
                      onChange={handleChange}
                      placeholder="Size preference, gift note, or delivery instructions..."
                      className={`${styles.input} ${styles.textarea}`}
                    />
                  </div>

                  <button type="submit" className={styles.submitBtn}>
                    Order via WhatsApp <span aria-hidden="true">→</span>
                  </button>

                  <p className={styles.privacyNotice}>
                    Submitting formats your name, phone, delivery address, and cart items in WhatsApp so we can confirm your merchandise request.{" "}
                    <Link href="/privacy-policy" className={styles.privacyNoticeLink}>
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
