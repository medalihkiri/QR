import React from 'react';
import { Flame } from 'lucide-react';

export type MenuItemType = 'hero' | 'standard' | 'text-only' | 'callout';

export interface MenuItemData {
  id: string;
  type: MenuItemType;

  title?: string;
  description?: string;
  price?: number;
  imageUrl?: string;

  picturedWith?: string;
  picturedWithPrice?: number;
  images?: string[];

  aLaCartePrice?: number;
  comboPrice?: number;
  comboName?: string;

  message?: string;
  highlightedText?: string;
  icon?: React.ReactNode;
}

export interface MenuCategoryData {
  id: string;
  navName: string;
  title: string;
  subtitle?: string;
  items: MenuItemData[];
}

/** Formater de prix en Dinar Tunisien (DT) */
export const formatPrice = (price: number): string =>
  `${price.toFixed(3)} DT`;

export const MENU_DATA: MenuCategoryData[] = [
  {
    id: 'sandwichs',
    navName: 'Sandwichs',
    title: 'Nos Signatures',
    subtitle: 'Fait maison. Chaque jour. Jamais congelé.',
    items: [
      {
        id: 'fricasse-royal',
        type: 'hero',
        title: 'Le Sandwich Royal',
        price: 14.500,
        imageUrl:
          'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
        picturedWith: 'Frites Maison',
        picturedWithPrice: 5.000,
        description:
          "Notre sandwich signature. Brioche dorée à l'huile d'olive, thon de qualité, harissa maison, olives marinées, câpres, œuf dur et pomme de terre. Servi avec nos frites croustillantes.",
        images: [
          'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1594212267868-b769ea84cbf9?auto=format&fit=crop&q=80&w=800',
        ],
      },
      {
        id: 'sandwich-merguez',
        type: 'standard',
        title: 'Sandwich Merguez Grillé',
        description:
          'Merguez grillées au feu de bois, sauce tomate épicée, oignons frais, persil, harissa douce. Pain maison soufflé.',
        imageUrl:
          'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=300',
        price: 16.000,
        aLaCartePrice: 16.000,
        comboPrice: 20.500,
        comboName: '+Frites +Boisson',
        images: [
          'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
        ],
      },
      {
        id: 'kafteji-sandwich',
        type: 'standard',
        title: 'Kafteji Maison',
        description:
          'Légumes frits (courgettes, poivrons, potiron), œufs battus, harissa, câpres et olives. Recette authentiquement tunisienne.',
        imageUrl:
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300',
        price: 12.500,
        aLaCartePrice: 12.500,
        comboPrice: 17.000,
        comboName: '+Frites +Boisson',
        images: [
          'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
        ],
      },
      {
        id: 'upsell-double',
        type: 'callout',
        message: 'Transformez votre sandwich en',
        highlightedText: 'DOUBLE pour +4 DT !',
        icon: React.createElement(Flame, { size: 20 }),
      },
    ],
  },
  {
    id: 'entrees',
    navName: 'Entrées & Sides',
    title: 'À Partager',
    items: [
      {
        id: 'brik-thon',
        type: 'standard',
        title: 'Brik au Thon',
        description:
          'Malsouka croustillante, thon, œuf entier, câpres, persil et harissa. Frit à la commande.',
        imageUrl:
          'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=300',
        price: 8.500,
        aLaCartePrice: 8.500,
        comboPrice: 11.000,
        comboName: 'Format Famille',
        images: [
          'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=800',
        ],
      },
      {
        id: 'frites-maison',
        type: 'text-only',
        title: 'Frites Maison',
        description: 'Pommes de terre fraîches coupées en julienne, sel de mer. Crispy outside, moelleuses inside.',
        price: 5.000,
      },
      {
        id: 'mechouia',
        type: 'text-only',
        title: 'Salade Mechouia',
        description: 'Poivrons et tomates grillés, ail, câpres, thon, huile d\'olive. Servi avec du pain.',
        price: 6.500,
      },
      {
        id: 'lablabi',
        type: 'text-only',
        title: 'Lablabi Express',
        description: 'Soupe de pois chiches, cumin, harissa, citron, pain rassi, œuf et câpres.',
        price: 7.000,
      },
    ],
  },
  {
    id: 'boissons',
    navName: 'Boissons',
    title: 'Rafraîchissements',
    items: [
      {
        id: 'citronnade',
        type: 'text-only',
        title: 'Citronnade Maison',
        description: 'Citrons pressés minute, eau minérale, sucre de canne. Resservis à volonté.',
        price: 3.500,
      },
      {
        id: 'the-menthe',
        type: 'text-only',
        title: 'Thé à la Menthe',
        description: 'Thé vert Gunpowder, menthe fraîche cueillie, pignons. Servi brûlant.',
        price: 2.500,
      },
      {
        id: 'boga',
        type: 'text-only',
        title: 'Boga / Boisson Fraîche',
        description: 'Boga Limon, Coca-Cola, Sprite, Eau minérale Safia. Fraîche.',
        price: 2.000,
      },
    ],
  },
];
