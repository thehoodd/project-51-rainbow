import { Product } from '@/data/products';

export type MoodId = 'chocolatey' | 'fruity' | 'nutty' | 'classic';

export interface MoodOption {
  id: MoodId;
  label: string;
  dotColor: string;
}

export const MOOD_OPTIONS: MoodOption[] = [
  { id: 'chocolatey', label: 'Chocolatey', dotColor: '#6B3E2E' },
  { id: 'fruity', label: 'Fruity', dotColor: '#F1592B' },
  { id: 'nutty', label: 'Nutty', dotColor: '#B57B3C' },
  { id: 'classic', label: 'Classic', dotColor: '#6D5686' },
];

// Explicit keyword rules matched ONLY against words present in existing product names
const MOOD_KEYWORDS: Record<MoodId, string[]> = {
  chocolatey: [
    'chocolate',
    'choco',
    'coco',
    'brownie',
    'nutella',
    'rocher',
    'kitkat',
    'kit kat',
    'dairy milk',
    'fudge',
    'black forest',
    'mississippi mud',
  ],
  fruity: [
    'mango',
    'strawberry',
    'blueberry',
    'black current',
    'kiwi',
    'sitafal',
    'pineapple',
    'guava',
    'banana',
    'fruit salad',
    'anjeer',
    'draksh',
  ],
  nutty: [
    'kaju',
    'almond',
    'pista',
    'pistachio',
    'badam',
    'walnut',
    'dryfruit',
    'dry fruit',
    'nutella',
    'rocher',
  ],
  classic: [
    'vanilla',
    'butterscotch',
    'rajbhog',
    'kesar',
    'mawa',
    'mava',
    'malai',
    'rabdi',
    'lassi',
    'rose',
    'gulab',
    'gulkand',
    'mastani',
    'rajwadi',
    'shalimar',
    'pan masala',
  ],
};

export function getProductMoods(productName: string): MoodId[] {
  const lower = productName.toLowerCase();
  return (Object.keys(MOOD_KEYWORDS) as MoodId[]).filter((mood) =>
    MOOD_KEYWORDS[mood].some((kw) => lower.includes(kw))
  );
}

export function matchesMood(product: Product, mood: MoodId | null): boolean {
  if (!mood) return true;
  const lower = product.name.toLowerCase();
  return MOOD_KEYWORDS[mood].some((kw) => lower.includes(kw));
}
