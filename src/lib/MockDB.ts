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
  { id: '1', name: 'Nocta Cold Brew', category: 'Coffee', price: 6.5, promo_flag: true, promo_text: 'Best Seller', image_url: 'https://images.unsplash.com/photo-1517701604599-bb28b3650422?w=500&q=80' },
  { id: '2', name: 'Swiss Flat White', category: 'Coffee', price: 5.5, promo_flag: false, image_url: 'https://images.unsplash.com/photo-1572442388796-11668a07e15a?w=500&q=80' },
  { id: '3', name: 'Crimson Tart', category: 'Dessert', price: 8.0, promo_flag: true, promo_text: 'Limited', image_url: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80' },
  { id: '4', name: 'Avocado Noir Toast', category: 'Brunch', price: 14.0, promo_flag: false, image_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&q=80' },
  { id: '5', name: 'Cyber Matcha', category: 'Tea', price: 7.0, promo_flag: false, image_url: 'https://images.unsplash.com/photo-1582733315328-84996b7396fe?w=500&q=80' },
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: '✨', color: '#111111' },
  { id: 'coffee', name: 'Coffee', icon: '☕', color: '#FF0033' },
  { id: 'dessert', name: 'Dessert', icon: '🍰', color: '#8A8A8A' },
  { id: 'brunch', name: 'Brunch', icon: '🍽️', color: '#F2F2F2' },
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
