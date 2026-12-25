import React from 'react';
import Link from 'next/link';
import styles from '../ProductsV2.module.css';

export interface ClosingBannerProps {
  totalStores: number;
}

export default function ClosingBanner({ totalStores }: ClosingBannerProps) {
  return (
    <div className={styles.closingWrap}>
      <section className={styles.closingBanner} aria-labelledby="v2-closing-title">
        <span className={styles.closingEyebrow}>Ready for a Scoop?</span>
        <h2 id="v2-closing-title" className={styles.closingTitle}>
          Found your flavour?
        </h2>
        <p className={styles.closingDesc}>
          Find a 51 Rainbow parlour across {totalStores} outlets, or bring the Rainbow experience to
          your city.
        </p>
        <div className={styles.closingActions}>
          <Link href="/storelocator" className={styles.closingPrimaryBtn}>
            Find a Store <span aria-hidden="true">→</span>
          </Link>
          <Link href="/franchise" className={styles.closingSecondaryBtn}>
            Explore Franchise
          </Link>
        </div>
      </section>
    </div>
  );
}
