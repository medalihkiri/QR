export interface User {
  id: string;
  phone: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  promo_flag: boolean;
  promo_text?: string;
  image_url: string;
  images: string[];            // gallery (first = hero)
  description: string;
  tags?: string[];
}

export interface SpinResult {
  id: string;
  user_id: string;
  result: string;
  timestamp: string;
}

export interface LoyaltyCard {
  user_id: string;
  points: number;
  reward_claimed: boolean;
}

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nocta Cold Brew',
    category: 'Coffee',
    price: 6.5,
    promo_flag: true,
    promo_text: 'Best Seller',
    image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    ],
    description:
      'Slow-steeped for 18 hours in small batches, our Cold Brew delivers a silky, full-bodied coffee hit with zero bitterness. Served over hand-cracked ice with your choice of oat or whole milk.',
    tags: ['cold', 'smooth', '18h steep'],
  },
  {
    id: '2',
    name: 'Swiss Flat White',
    category: 'Coffee',
    price: 5.5,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    ],
    description:
      'A double-shot ristretto softened with velvety microfoam. The ratio is everything — precise, bold, and dangerously drinkable. The flat white done exactly right.',
    tags: ['ristretto', 'hot', 'creamy'],
  },
  {
    id: '3',
    name: 'Crimson Tart',
    category: 'Dessert',
    price: 8.0,
    promo_flag: true,
    promo_text: 'Limited',
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
      'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80',
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80',
    ],
    description:
      'A hand-pressed butter crust filled with seasonal wild berries and a whisper of rose. Topped with a burnished honey glaze and crushed pistachios. Limited to 12 daily.',
    tags: ['seasonal', 'gluten', 'handmade'],
  },
  {
    id: '4',
    name: 'Avocado Noir Toast',
    category: 'Brunch',
    price: 14.0,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      'https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?w=600&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    ],
    description:
      'Charcoal sourdough from our bakery partner, smashed with Hass avocado, a soft-poached egg, microgreens, everything-bagel seasoning, and a drizzle of chili oil. Brunch perfected.',
    tags: ['vegan option', 'egg', 'sourdough'],
  },
  {
    id: '5',
    name: 'Cyber Matcha',
    category: 'Tea',
    price: 7.0,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80',
      'https://images.unsplash.com/photo-1523906921802-b5d2d899e93b?w=600&q=80',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80',
    ],
    description:
      'Ceremonial-grade Japanese matcha whisked to a smooth froth and layered over cold oat milk. A clean, focused energy with earthy depth — no crash, all clarity.',
    tags: ['vegan', 'ceremonial grade', 'iced'],
  },
  {
    id: '6',
    name: 'Burnt Honey Latte',
    category: 'Coffee',
    price: 7.5,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    ],
    description:
      'Our house espresso blended with warm caramelised honey syrup and steamed whole milk. A subtle bitterness that opens into golden sweetness — your new morning ritual.',
    tags: ['sweet', 'warm', 'seasonal'],
  },
];

export const CATEGORIES = [
  { id: 'all',     name: 'All',     icon: '✦' },
  { id: 'coffee',  name: 'Coffee',  icon: '☕' },
  { id: 'dessert', name: 'Dessert', icon: '🍰' },
  { id: 'brunch',  name: 'Brunch',  icon: '🍳' },
  { id: 'tea',     name: 'Tea',     icon: '🍵' },
];

export const MockDB = {
  getProducts: () => Promise.resolve(PRODUCTS),
  getCategories: () => Promise.resolve(CATEGORIES),

  getUser: (): User | null => {
    const user = localStorage.getItem('nocta_user');
    return user ? JSON.parse(user) : null;
  },

  setUser: (phone: string) => {
    const user = { id: Math.random().toString(36).substr(2, 9), phone };
    localStorage.setItem('nocta_user', JSON.stringify(user));
    return user;
  },

  getSpins: (userId: string): SpinResult[] => {
    const spins = localStorage.getItem(`spins_${userId}`);
    return spins ? JSON.parse(spins) : [];
  },

  addSpin: (userId: string, result: string) => {
    const spins = MockDB.getSpins(userId);
    const newSpin = { id: Math.random().toString(36).substr(2, 9), user_id: userId, result, timestamp: new Date().toISOString() };
    localStorage.setItem(`spins_${userId}`, JSON.stringify([...spins, newSpin]));
    return newSpin;
  },

  getLoyalty: (userId: string): LoyaltyCard => {
    const card = localStorage.getItem(`loyalty_${userId}`);
    return card ? JSON.parse(card) : { user_id: userId, points: 0, reward_claimed: false };
  },

  incrementLoyalty: (userId: string) => {
    const card = MockDB.getLoyalty(userId);
    if (card.points < 5) {
      card.points += 1;
    } else if (card.points === 5) {
      card.points = 0;
      card.reward_claimed = true;
    }
    localStorage.setItem(`loyalty_${userId}`, JSON.stringify(card));
    return card;
  }
};
