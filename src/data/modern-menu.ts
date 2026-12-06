import React from 'react';
import { Flame } from 'lucide-react';

export type MenuItemType = 'hero' | 'standard' | 'text-only' | 'callout';

export interface MenuItemData {
  id: string;
  type: MenuItemType;

  // Basic Info
  title?: string;
  title_ar?: string;
  description?: string;
  description_ar?: string;
  price?: number;
  imageUrl?: string;
 
  // Hero Specific
  picturedWith?: string;
  picturedWith_ar?: string;
  picturedWithPrice?: number;
  images?: string[]; // For product modal carousel

  // Standard Specific
  aLaCartePrice?: number;
  comboPrice?: number;
  comboName?: string;

  // Callout Specific
  message?: string;
  highlightedText?: string;
  icon?: React.ReactNode;
}

export interface MenuCategoryData {
  id: string;
  navName: string; 
  navName_ar: string;
  title: string; 
  title_ar: string;
  subtitle?: string; 
  subtitle_ar?: string;
  items: MenuItemData[];
}

export const MENU_DATA: MenuCategoryData[] = [
  {
    id: 'burgers',
    navName: 'Signature Burgers',
    navName_ar: 'برجر مميز',
    title: 'Our Signatures',
    title_ar: 'توقيعاتنا',
    subtitle: 'Smashed daily. Never frozen.',
    subtitle_ar: 'يُحضر يومياً. ليس مجمد.',
    items: [
      {
        id: 'royal-truffle',
        type: 'hero',
        title: 'The Royal Truffle Double',
        title_ar: 'رويال ترافل دبل',
        price: 24.50,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
        picturedWith: 'Parmesan Truffle',
        picturedWith_ar: 'بارميزان ترافل',
        picturedWithPrice: 6.99,
        description: 'Our signature masterpiece. Two 3oz smashed patties, aged white cheddar, caramelized onions, house-made truffle aioli, all on a toasted artisan brioche bun. Pictured with our Parmesan Truffle fries.',
        description_ar: 'تحفة فنية مميزة. شريحتان من اللحم البقري، جبنة شيدر معتقة، بصل مكرمل، صوص ترافل أيولي، داخل خبز بريوش محمص.',
        images: [
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1594212267868-b769ea84cbf9?auto=format&fit=crop&q=80&w=800'
        ]
      },
      {
        id: 'classic-smash',
        type: 'standard',
        title: 'Classic Nocta Smash',
        title_ar: 'كلاسيك نوكتا سماش',
        description: 'Two 3oz patties, house sauce, American cheese, house pickles, potato bun. Handcrafted locally.',
        description_ar: 'شريحتان من اللحم البقري، صوص خاص، جبنة أمريكية، مخلل، خبز البطاطس. محضرة يدوياً بمحبة.',
        imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=300',
        price: 14.00,
        aLaCartePrice: 14.00,
        comboPrice: 18.50,
        comboName: 'Make It A Combo',
        images: [
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800'
        ]
      },
      {
        id: 'spicy-chicken',
        type: 'standard',
        title: 'Spicy Crispy Chicken',
        title_ar: 'سبايسي كريسبي تشيكن',
        description: 'Nashville hot dipped breast, spicy slaw, honey butter. Served with extra pickles.',
        description_ar: 'صدر دجاج مقرمش بصوص ناشفيل الحار، سلطة ملفوف حارة، زبدة العسل. تقدم مع مخلل إضافي.',
        imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=300',
        price: 15.00,
        aLaCartePrice: 15.00,
        comboPrice: 19.50,
        comboName: 'Make It A Combo',
        images: [
          'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1626082895617-2c6ae3476449?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
        ]
      },
      {
        id: 'upsell-triple',
        type: 'callout',
        message: 'Ask your server to make any burger a',
        highlightedText: 'TRIPLE for +$4!',
        icon: React.createElement(Flame, { size: 20, className: "text-primary" })
      }
    ]
  },
  {
    id: 'starters',
    navName: 'Starters & Sides',
    navName_ar: 'المقبلات والجانبيات',
    title: 'To Share',
    title_ar: 'للمشاركة',
    items: [
      {
        id: 'ghost-fries',
        type: 'standard',
        title: 'Loaded Ghost Fries',
        title_ar: 'لوديد جوست فرايز',
        description: 'Crinkle cut fries, ghost pepper cheese sauce, chopped bacon, jalapeños.',
        description_ar: 'بطاطس مقلية مع صوص جبنة فلفل الجوست، مفروم اللحم، وفلفل هالبينو.',
        imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=300',
        price: 9.50,
        aLaCartePrice: 9.50,
        comboPrice: 12.00,
        comboName: 'Shared Size',
        images: [
          'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1630431341973-02e1b662ce3b?auto=format&fit=crop&q=80&w=800'
        ]
      },
      {
        id: 'sidewinder-fries',
        type: 'text-only',
        title: 'Classic Sidewinder Fries',
        title_ar: 'كلاسيك سايدويندر فرايز',
        description: 'Crispy thick-cut sidewinder fries seasoned with coarse sea salt.',
        description_ar: 'بطاطس سميكة وكلاسيكية بملح البحر.',
        price: 5.00
      },
      {
        id: 'onion-rings',
        type: 'text-only',
        title: 'Onion Rings',
        title_ar: 'حلقات بصل',
        description: 'Beer-battered thick cut onion rings served with house-made ranch.',
        description_ar: 'حلقات بصل محضرة يدوياً تقدم مع صوص رانش.',
        price: 6.50
      }
    ]
  },
  {
    id: 'drinks',
    navName: 'Refreshments',
    navName_ar: 'مشروبات منعشة',
    title: 'Refreshments',
    title_ar: 'مشروبات',
    items: [
      {
        id: 'fountain-soda',
        type: 'text-only',
        title: 'Fountain Soda',
        title_ar: 'صودا',
        description: 'Coke, Sprite, Diet Coke, Dr. Pepper. Free refills.',
        description_ar: 'كوكاكولا، سبرايت، دايت كوك. إعادة تعبئة مجانية.',
        price: 2.99
      },
      {
        id: 'vanilla-shake',
        type: 'text-only',
        title: 'Vanilla Bean Shake',
        title_ar: 'ميلك شيك فانيلا',
        description: 'Hand-spun vanilla bean ice cream topped with whipped cream.',
        description_ar: 'ميلك شيك آيس كريم الفانيلا الغني مغطى بالكريمة المخفوقة.',
        price: 6.99
      }
    ]
  }
];
