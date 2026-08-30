import percaleSheets from '../assets/images/product_percale_sheets_1787777429414.jpg';
import linenDuvet from '../assets/images/product_linen_duvet_1787777443944.jpg';
import silkPillowcases from '../assets/images/product_silk_pillowcases_1787777457374.jpg';
import waffleBlanket from '../assets/images/product_waffle_blanket_1787777470029.jpg';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: 'mattress-encasing',
    name: 'Mattress Allergen Encasing',
    category: 'Protection',
    price: 145,
    image: percaleSheets,
    description: 'A fully enclosed, zippered mattress protector featuring our proprietary microfilament technology. Blocks >99% of dust-mite allergens without any chemical treatments or plastic coatings.',
    features: [
      'Pore size effectively <1µm',
      'Breathable, moisture-wicking microchannels',
      'Oeko-Tex Standard 100 Class 1 Certified',
      'Washable at 60°C for deep sanitization'
    ]
  },
  {
    id: 'pillow-encasing',
    name: 'Pillow Allergen Encasing',
    category: 'Protection',
    price: 45,
    image: silkPillowcases,
    description: 'Designed to create an impenetrable barrier around your pillow, eliminating night-time congestion and dermatological irritation while maintaining a soft, quiet feel.',
    features: [
      'Reduces exposure in the breathing zone',
      'No rustling or crinkling sounds',
      'Zipper flap for total containment',
      'Extends the life of your pillow'
    ]
  },
  {
    id: 'comforter-encasing',
    name: 'Comforter Allergen Encasing',
    category: 'Protection',
    price: 185,
    image: linenDuvet,
    description: 'A lightweight, completely breathable encasing for your duvet or comforter. Prevents allergens from accumulating in the most difficult-to-wash part of your bedding.',
    features: [
      'Seamless integration under normal covers',
      'Prevents allergen reservoir build-up',
      'Maintains thermal regulation',
      'Durable construction for long-term use'
    ]
  },
  {
    id: 'travel-set',
    name: 'AllerSafe Travel Set',
    category: 'Bundles',
    price: 110,
    image: waffleBlanket,
    description: 'Take your protection protocol anywhere. Includes a portable mattress sheet, pillow encasing, and a travel bag, ensuring allergy-free sleep in hotels or guest rooms.',
    features: [
      'Compact, travel-ready pouch',
      'Fits standard hotel bedding sizes',
      'Immediate symptom relief away from home',
      'Easy to launder on the go'
    ]
  }
];
