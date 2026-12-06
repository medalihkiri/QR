export interface User {
  id: string;
  phone: string;
}

export interface Product {
  id: string;
  name: string;
  name_ar: string;
  category: string;
  category_ar: string;
  price: number;
  badge?: 'bestseller' | 'chefs_pick' | 'new' | null; // F&B conversion badge
  promo_flag: boolean;
  promo_text?: string;
  promo_text_ar?: string;
  image_url: string;
  images: string[];
  description: string;
  description_ar: string;
  tags?: string[];
  tags_ar?: string[];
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
    name_ar: 'كولد برو نوكتا',
    category: 'Coffee',
    category_ar: 'قهوة',
    price: 6.5,
    badge: 'bestseller',
    promo_flag: true,
    promo_text: 'Best Seller',
    promo_text_ar: 'الأكثر مبيعاً',
    image_url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    ],
    description:
      'Slow-steeped 18 hours in small batches. Silky, full-bodied, zero bitterness. Served over hand-cracked ice with oat or whole milk.',
    description_ar:
      'منقوع ببطء ١٨ ساعة على دفعات صغيرة. نكهة حريرية وقوية بدون أي مرارة. يُقدم على ثلج مجروش يدوياً مع حليب الشوفان أو الحليب الكامل.',
    tags: ['cold', 'smooth', '18h steep'],
    tags_ar: ['بارد', 'سلس', 'نقع ١٨ ساعة'],
  },
  {
    id: '2',
    name: 'Swiss Flat White',
    name_ar: 'فلات وايت سويسري',
    category: 'Coffee',
    category_ar: 'قهوة',
    price: 5.5,
    badge: 'chefs_pick',
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    ],
    description:
      'Double-shot ristretto with silky microfoam. Precise ratio, bold, dangerously drinkable — the flat white done right.',
    description_ar:
      'ريستريتو مزدوج مع رغوة مخملية ناعمة. توازن دقيق بين القوة والسلاسة — الفلات وايت كما يجب أن يكون.',
    tags: ['ristretto', 'hot', 'creamy'],
    tags_ar: ['ريستريتو', 'ساخن', 'كريمي'],
  },
  {
    id: '3',
    name: 'Crimson Tart',
    name_ar: 'تارت القرمزي',
    category: 'Dessert',
    category_ar: 'حلويات',
    price: 8.0,
    badge: null,
    promo_flag: true,
    promo_text: 'Limited',
    promo_text_ar: 'محدود',
    image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80',
      'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80',
      'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&q=80',
    ],
    description:
      'Hand-pressed butter crust, seasonal wild berries, a whisper of rose, burnished honey glaze and crushed pistachios. 12 daily.',
    description_ar:
      'عجينة زبدة يدوية مع توت بري موسمي ولمسة من الورد، مغطاة بقطرات العسل والفستق. فقط ١٢ قطعة يومياً.',
    tags: ['seasonal', 'gluten', 'handmade'],
    tags_ar: ['موسمي', 'غلوتين', 'محضر يدوياً'],
  },
  {
    id: '4',
    name: 'Avocado Noir Toast',
    name_ar: 'توست أفوكادو نوار',
    category: 'Brunch',
    category_ar: 'فطور متأخر',
    price: 14.0,
    badge: 'new',
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      'https://images.unsplash.com/photo-1603046891726-36bfd957e0bf?w=600&q=80',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    ],
    description:
      'Charcoal sourdough from our bakery partner, smashed Hass avocado, soft-poached egg, microgreens, everything-bagel seasoning, chili oil. Brunch perfected.',
    description_ar:
      'خبز ساوردو بالفحم، أفوكادو هاس، بيضة مسلوقة، خضروات دقيقة، توابل البيغل وزيت فلفل حار. الفطور المثالي.',
    tags: ['vegan option', 'egg', 'sourdough'],
    tags_ar: ['خيار نباتي', 'بيض', 'ساوردو'],
  },
  {
    id: '5',
    name: 'Cyber Matcha',
    name_ar: 'ماتشا سايبر',
    category: 'Tea',
    category_ar: 'شاي',
    price: 7.0,
    badge: null,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80',
      'https://images.unsplash.com/photo-1523906921802-b5d2d899e93b?w=600&q=80',
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80',
    ],
    description:
      'Ceremonial-grade Japanese matcha whisked to froth, layered over cold oat milk. Clean energy, no crash, all clarity.',
    description_ar:
      'ماتشا يابانية فاخرة مخفوقة حتى الرغوة، فوق حليب الشوفان البارد. طاقة نظيفة وصفاء ذهني كامل.',
    tags: ['vegan', 'ceremonial', 'iced'],
    tags_ar: ['نباتي', 'فاخر', 'مثلج'],
  },
  {
    id: '6',
    name: 'Burnt Honey Latte',
    name_ar: 'لاتيه العسل المحروق',
    category: 'Coffee',
    category_ar: 'قهوة',
    price: 7.5,
    badge: null,
    promo_flag: false,
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
    ],
    description:
      'House espresso with warm caramelised honey syrup and steamed whole milk. Subtle bitterness opening into golden sweetness.',
    description_ar:
      'إسبريسو البيت مع شراب عسل مكرمل وحليب مبخر. مرارة خفيفة تتحول إلى حلاوة ذهبية — روتينك الصباحي الجديد.',
    tags: ['sweet', 'warm', 'seasonal'],
    tags_ar: ['حلو', 'دافئ', 'موسمي'],
  },
];

export const CATEGORIES = [
  { id: 'all',     name: 'All',     name_ar: 'الكل',     icon: '✦' },
  { id: 'coffee',  name: 'Coffee',  name_ar: 'قهوة',     icon: '☕' },
  { id: 'dessert', name: 'Dessert', name_ar: 'حلويات',   icon: '🍰' },
  { id: 'brunch',  name: 'Brunch',  name_ar: 'فطور',     icon: '🍳' },
  { id: 'tea',     name: 'Tea',     name_ar: 'شاي',      icon: '🍵' },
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
    const newSpin = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: userId,
      result,
      timestamp: new Date().toISOString(),
    };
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
  },
};
