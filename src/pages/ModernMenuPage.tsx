import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { StickyCategoryNav } from '../components/modern-menu/StickyCategoryNav';
import { HeroMenuItem } from '../components/modern-menu/HeroMenuItem';
import { StandardMenuItem } from '../components/modern-menu/StandardMenuItem';
import { TextOnlyMenuItem } from '../components/modern-menu/TextOnlyMenuItem';
import { InlineCalloutBanner } from '../components/modern-menu/InlineCalloutBanner';
import { ProductModal, type ProductData } from '../components/modern-menu/ProductModal';
import { MENU_DATA, type MenuItemData } from '../data/modern-menu';

export const ModernMenuPage = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const isRtl = i18n.language === 'ar';
  const [activeCat, setActiveCat] = useState(MENU_DATA[0].id);
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);

  const scrollTo = (id: string) => {
    setActiveCat(id);
    const element = document.getElementById(id);
    if (element) {
      // Offset context for the sticky header
      const y = element.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = MENU_DATA.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
      const scrollPosition = window.scrollY + 100; // Offset

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          if (activeCat !== section.id) {
            setActiveCat(section.id);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCat]);

  const handleProductClick = (item: MenuItemData) => {
    if (item.type === 'hero' || item.type === 'standard') {
      setSelectedProduct({
        title: isRtl ? (item.title_ar || item.title!) : item.title!,
        price: item.price!,
        description: isRtl ? (item.description_ar || item.description || '') : (item.description || ''),
        comboPrice: item.comboPrice,
        comboName: item.comboName,
        images: item.images || (item.imageUrl ? [item.imageUrl] : [])
      });
    }
  };

  return (
    <div className="w-full bg-paper-white min-h-screen pb-20 relative font-body text-text-body">
      
      {/* Sticky Top Nav */}
      <StickyCategoryNav 
        categories={MENU_DATA.map(c => ({ id: c.id, name: isRtl ? c.navName_ar : c.navName }))} 
        activeCategory={activeCat} 
        onSelectCategory={scrollTo} 
      />

      <div className="pt-2">
        {MENU_DATA.map((category, index) => (
          <section key={category.id} id={category.id}>
            <div className={`px-4 py-5 bg-off-white border-text-muted/10 ${index === 0 ? 'border-b py-6' : 'border-y mt-2'}`}>
              <h2 className={`font-display font-black text-text-heading uppercase tracking-wide ${isRtl ? 'text-right' : ''} ${index === 0 ? 'text-3xl' : 'text-xl'}`}>
                {isRtl ? category.title_ar : category.title}
              </h2>
              {category.subtitle && (
                <p className={`font-body text-sm text-text-muted mt-1 ${isRtl ? 'text-right' : ''}`}>
                  {isRtl ? category.subtitle_ar : category.subtitle}
                </p>
              )}
            </div>

            {category.items.map((item) => {
              if (item.type === 'hero') {
                return (
                  <HeroMenuItem 
                    key={item.id}
                    title={(isRtl ? item.title_ar : item.title) || item.title!}
                    price={item.price!}
                    imageUrl={item.imageUrl!}
                    picturedWith={isRtl ? item.picturedWith_ar : item.picturedWith}
                    picturedWithPrice={item.picturedWithPrice}
                    onClick={() => handleProductClick(item)}
                  />
                );
              }

              if (item.type === 'standard') {
                return (
                  <StandardMenuItem 
                    key={item.id}
                    title={(isRtl ? item.title_ar : item.title) || item.title!}
                    description={(isRtl ? item.description_ar : item.description) || item.description!}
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
                    title={(isRtl ? item.title_ar : item.title) || item.title!}
                    description={(isRtl ? item.description_ar : item.description) || item.description!}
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
      </div>

      {/* Navigation Buttons for modern features */}
      <div className="px-4 py-10 mt-2 flex flex-col gap-3">
        <button 
          onClick={() => navigate('/modern/spin')}
          className="w-full bg-[#E31837] text-white font-black py-4 rounded-xl uppercase tracking-widest text-sm shadow-md active:scale-[0.98] transition-all flex items-center justify-between px-6"
        >
          <span>{isRtl ? 'دور واربح' : 'Spin to Win'}</span>
          <span className="rtl:rotate-180 tracking-normal text-lg">→</span>
        </button>
        <button 
          onClick={() => navigate('/modern/loyalty')}
          className="w-full bg-white text-[#111] border-2 border-gray-200 font-black py-4 rounded-xl uppercase tracking-widest text-sm active:scale-[0.98] transition-all flex items-center justify-between px-6"
        >
          <span>{isRtl ? 'القهوة السادسة مجانية' : 'Loyalty Card'}</span>
          <span className="rtl:rotate-180 tracking-normal text-lg">→</span>
        </button>
      </div>

      <ProductModal 
        isOpen={selectedProduct !== null} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </div>
  );
};
