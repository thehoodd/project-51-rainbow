import React from 'react';
import { Metadata } from 'next';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS, getProductsByCategory } from '@/data/products';
import { STORES } from '@/data/stores';
import FaqSection, { FaqItem } from '@/app/components/common/FaqSection';
import ProductsV2Client, { CategoryGroup } from './components/ProductsV2Client';
import ClosingBanner from './components/ClosingBanner';
import styles from './ProductsV2.module.css';

export const metadata: Metadata = {
  title: "What's Your Scoop Today? | 51 Rainbow Ice Cream",
  description:
    'Explore all 13 collections of 51 Rainbow handcrafted ice creams, royal faloodas, thickshakes, sundaes, waffles, cold coco, and 750ml family tubs.',
  robots: {
    index: false,
    follow: false,
  },
};

const CATEGORY_SOFT_TINTS: Record<string, string> = {
  scoop: '#FFF4E8',
  falooda: '#FDF0F4',
  thickshakes: '#FEF8E4',
  sundaes: '#F5EFFC',
  cakes: '#FEF0F3',
  waffles: '#EEF8FD',
  'brownie-desserts': '#F2F8EE',
  coco: '#FBF1F3',
  smoothies: '#FFF6E3',
  'fresh-cream': '#F5EFFC',
  milkshakes: '#EDF7FC',
  'live-ice-cream': '#F1F9F0',
  'party-tubs': '#FFF5E6',
};

const HERO_FLOATING_IDS = [
  'falooda-red-rose-falooda',
  'thickshakes-nutella-thickshake',
  'waffles-nutella-waffle',
];

const PRODUCTS_V2_FAQS: FaqItem[] = [
  {
    question: 'What categories of desserts does 51 Rainbow offer?',
    answer:
      '51 Rainbow offers 13 collections handcrafted with 100% pure dairy milk, fresh fruits, and zero artificial vegetable fats: Artisan Scoops, Royal Faloodas, Gourmet Thickshakes, Signature Sundaes, Ice Cream Cakes, Belgian Waffles, Brownie Dessert Tubs, Surti Cold Coco, Fruit Smoothies, Fresh Fruit Cream, Classic Milkshakes & Specials, Live Stone Ice Cream, and 750ml Family Party Tubs.',
  },
  {
    question: 'Can I buy 51 Rainbow ice cream packs for parties or home gatherings?',
    answer:
      'Yes. Our Family Party Tubs collection features super-saver 750ml takeaway tubs made with 100% pure dairy milk across classic scoops, dry fruit, fusion, and seasonal flavours.',
  },
  {
    question: 'Where can I find a 51 Rainbow outlet near me?',
    answer:
      'You can browse all 56 listed 51 Rainbow parlours across India and Texas (USA) on our Store Locator page (/storelocator), filter by Country, State, or City/Town, view outlet phone links, and open Google Maps directions.',
  },
  {
    question: 'How do I enquire about opening a 51 Rainbow franchise?',
    answer:
      'Visit our Franchise page (/franchise) to reach out via WhatsApp, or submit an investment and franchise expansion enquiry through the Investors (/investors) or Contact (/contact) pages.',
  },
];

export default function ProductsV2Page() {
  const groups: CategoryGroup[] = CATEGORIES.map((category) => ({
    category,
    products: getProductsByCategory(category.slug),
    tintBg: CATEGORY_SOFT_TINTS[category.slug] ?? '#FFF8EE',
  }));

  const initialSpotlight =
    PRODUCTS.find((p) => p.slug === 'kesar-pista-ice-cream') ?? PRODUCTS[0];

  const floatingAccents = HERO_FLOATING_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <main className={styles.page}>
      <ProductsV2Client
        groups={groups}
        allProducts={PRODUCTS}
        initialSpotlight={initialSpotlight}
        floatingAccents={
          floatingAccents.length >= 3 ? floatingAccents : PRODUCTS.slice(1, 4)
        }
      />

      <FaqSection
        items={PRODUCTS_V2_FAQS}
        heading="Questions, Scooped"
        headingId="products-v2-faq-title"
        showContactCta={true}
      />

      <ClosingBanner totalStores={STORES.length} />
    </main>
  );
}
