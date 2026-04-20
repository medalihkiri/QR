import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { NewsTicker } from '../components/menu/NewsTicker';
import { SpotlightCarousel } from '../components/menu/SpotlightCarousel';

import { HeroMenuItem } from '../components/menu/HeroMenuItem';
import { StandardMenuItem } from '../components/menu/StandardMenuItem';
import { TextOnlyMenuItem } from '../components/menu/TextOnlyMenuItem';
import { InlineCalloutBanner } from '../components/menu/InlineCalloutBanner';
import { ProductModal, type ProductData } from '../components/menu/ProductModal';
import { CyberButton } from '../components/CyberButton';
import { MENU_DATA, type MenuItemData } from '../data/menu';

export const MenuPage = () => {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);

  const handleProductClick = (item: MenuItemData) => {
    if (item.type === 'hero' || item.type === 'standard') {
      setSelectedProduct({
        title: item.title!,
        price: item.price!,
        description: item.description || '',
        comboPrice: item.comboPrice,
        comboName: item.comboName,
        images: item.images || (item.imageUrl ? [item.imageUrl] : []),
      });
    }
  };

  return (
    <div className="w-full min-h-screen bg-paper relative">

      {/* ── 1. News Ticker ─────────────────────────────── */}
      <NewsTicker />


      {/* ── 3. Spotlight Carousel ──────────────────────── */}
      <SpotlightCarousel />

      {/* ── 4. Menu Sections ───────────────────────────── */}
      {MENU_DATA.map((category, index) => (
        <section key={category.id} id={category.id}>
          {/* Section header */}
          <div
            className="px-4 py-4 bg-dough border-b-2 border-ghost"
            style={{ borderTop: index > 0 ? '4px solid var(--color-ghost)' : 'none' }}
          >
            <h2
              className="font-display font-bold uppercase text-charcoal leading-none"
              style={{
                fontSize: index === 0 ? 'clamp(2rem, 9vw, 2.8rem)' : 'clamp(1.4rem, 6vw, 1.9rem)',
                lineHeight: 0.9,
                letterSpacing: '-0.01em',
              }}
            >
              {category.title}
            </h2>
            {category.subtitle && (
              <p
                className="font-mono text-stone uppercase mt-2"
                style={{ fontSize: 10, letterSpacing: '0.18em' }}
              >
                {category.subtitle}
              </p>
            )}
          </div>

          {/* Items */}
          {category.items.map((item) => {
            if (item.type === 'hero') {
              return (
                <HeroMenuItem
                  key={item.id}
                  title={item.title!}
                  price={item.price!}
                  imageUrl={item.imageUrl!}
                  picturedWith={item.picturedWith}
                  picturedWithPrice={item.picturedWithPrice}
                  onClick={() => handleProductClick(item)}
                />
              );
            }
            if (item.type === 'standard') {
              return (
                <StandardMenuItem
                  key={item.id}
                  title={item.title!}
                  description={item.description!}
                  imageUrl={item.imageUrl!}
                  aLaCartePrice={item.aLaCartePrice!}
                  comboPrice={item.comboPrice!}
                  comboName={item.comboName}
                  onClick={() => handleProductClick(item)}
                />
              );
            }
            if (item.type === 'text-only') {
              return (
                <TextOnlyMenuItem
                  key={item.id}
                  title={item.title!}
                  description={item.description!}
                  price={item.price!}
                />
              );
            }
            if (item.type === 'callout') {
              return (
                <InlineCalloutBanner
                  key={item.id}
                  message={item.message!}
                  highlightedText={item.highlightedText!}
                  icon={item.icon}
                />
              );
            }
            return null;
          })}
        </section>
      ))}

      {/* Retour Accueil */}
      <div className="px-6 py-10 flex justify-center bg-paper border-t-2 border-ghost">
        <CyberButton variant="outline" onClick={() => navigate('/')} fullWidth={false}>
          <div className="flex items-center gap-2">
            <ChevronLeft size={18} strokeWidth={2.5} />
            <span className="font-display font-bold uppercase tracking-wider text-sm mt-0.5">Retour à l'accueil</span>
          </div>
        </CyberButton>
      </div>

      {/* Product detail modal */}
      <ProductModal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </div>
  );
};
