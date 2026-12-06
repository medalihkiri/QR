import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MockDB, CATEGORIES } from '../lib/MockDB';
import type { Product } from '../lib/MockDB';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// ── F&B Badge ─────────────────────────────────────────────
const FBadge = ({ type }: { type: Product['badge'] }) => {
  const { t } = useTranslation();
  if (!type) return null;
  const map = {
    bestseller: { cls: 'badge-bestseller', label: t('menu.bestseller') },
    chefs_pick: { cls: 'badge-chefs-pick', label: t('menu.chefs_pick') },
    new:        { cls: 'badge-new',        label: t('menu.new') },
  };
  const b = map[type];
  return <span className={`pill-badge ${b.cls}`}>{b.label}</span>;
};

// ── Detail Sheet ──────────────────────────────────────────
const DetailSheet = ({ product, onClose }: { product: Product; onClose: () => void }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t, i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    setImgIdx(Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth));
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(24,16,12,0.5)', backdropFilter: 'blur(12px)' }}
        onClick={onClose}
      />
      <motion.div
        className="relative w-full max-w-[480px] bg-menu-paper rounded-t-[36px] shadow-hard overflow-hidden flex flex-col"
        style={{ height: '92vh' }}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 240, mass: 0.8 }}
      >
        {/* Drag handle */}
        <div className="flex-shrink-0 flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-black/10 rounded-full" />
        </div>

        <div className="flex-grow overflow-y-auto no-scrollbar">
          {/* ── Gallery ── */}
          <div className="relative w-full bg-menu-bg flex-shrink-0 overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <div
              ref={scrollRef} onScroll={handleScroll}
              className="flex h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
              dir="ltr"
            >
              {product.images.map((img, i) => (
                <img key={i} src={img} alt={ar ? product.name_ar : product.name}
                  className="w-full h-full object-cover flex-shrink-0 snap-center"
                  loading={i === 0 ? 'eager' : 'lazy'} />
              ))}
            </div>
            {/* Close — logical inset-inline-start */}
            <button
              onClick={onClose}
              className="absolute top-4 start-4 w-11 h-11 bg-white/90 backdrop-blur-sm shadow-med rounded-full flex items-center justify-center text-menu-dark active:scale-90 transition-transform border border-black/5"
            >
              <X size={18} strokeWidth={2.5} />
            </button>
            {product.images.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 scroll-indicator pointer-events-none">
                {product.images.map((_, i) => (
                  <div key={i} className={`indicator-dot ${i === imgIdx ? 'active' : ''}`} />
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className="p-6 pb-2">
            {/* Category + badge row */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <p className="text-label text-menu-subtle" style={{ fontSize: '9px' }}>
                {ar ? product.category_ar : product.category}
              </p>
              <FBadge type={product.badge} />
            </div>

            <div className="flex justify-between items-start gap-4 mb-4">
              <h2 className="font-display font-bold text-[1.5rem] text-menu-dark leading-tight tracking-tight flex-1">
                {ar ? product.name_ar : product.name}
              </h2>
              <div className="flex flex-col items-end flex-shrink-0">
                <span className="text-price text-menu-red text-xl">{product.price.toFixed(2)}</span>
                <span className="text-label text-menu-subtle mt-0.5" style={{ fontSize: '7px' }}>
                  {t('menu.incl_tax')}
                </span>
              </div>
            </div>

            <p className="font-body text-sm text-menu-gray opacity-80 mb-6" style={{ lineHeight: 1.7 }}>
              {ar ? product.description_ar : product.description}
            </p>

            {/* Tags */}
            {(ar ? product.tags_ar : product.tags)?.length && (
              <div className="flex flex-wrap gap-2 mb-6">
                {(ar ? product.tags_ar : product.tags)!.map((tag) => (
                  <span key={tag}
                    className="text-label text-menu-subtle px-3 py-1.5 rounded-full bg-menu-bg border border-menu-border"
                    style={{ fontSize: '9px' }}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── CTA Bar ── */}
        <div className="flex-shrink-0 px-5 py-4 bg-menu-paper border-t border-menu-divider safe-bottom">
          <button
            className="w-full bg-menu-red text-white font-black py-4 px-6 flex justify-between items-center rounded-2xl active:scale-[0.98] transition-all shadow-soft"
            style={{ minHeight: 56 }}
          >
            <span className="text-label" style={{ fontSize: '11px' }}>{t('menu.order_now')}</span>
            <div className="flex items-center gap-2">
              <span className="font-body font-bold text-lg leading-none">{product.price.toFixed(2)}</span>
              <ChevronRight size={18} className="rtl:rotate-180" />
            </div>
          </button>
          <button onClick={onClose}
            className="w-full mt-3 text-center text-label text-menu-subtle opacity-50 hover:opacity-100 transition-opacity py-2"
            style={{ fontSize: '9px', minHeight: 36 }}>
            {t('menu.go_back')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ── Highlight Banner ──────────────────────────────────────
const HighlightBanner = ({ products, onOpen }: { products: Product[]; onOpen: (p: Product) => void }) => {
  const [idx, setIdx] = useState(0);
  const { t, i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = setInterval(() => setIdx((p) => (p + 1) % products.length), 8000);
    return () => clearInterval(timer);
  }, [products.length]);

  if (products.length === 0) return null;
  const product = products[idx];
  const go = (dir: 1 | -1) => setIdx((p) => (p + dir + products.length) % products.length);

  return (
    <div className="relative w-full mb-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          className="relative w-full rounded-[28px] overflow-hidden cursor-pointer"
          style={{ aspectRatio: '4/5', maxHeight: 400 }}
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] as [number,number,number,number] }}
          onClick={() => onOpen(product)}
        >
          <img src={product.image_url} alt={ar ? product.name_ar : product.name}
            className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Promo badge — logical start */}
          {product.promo_flag && (
            <div className="absolute top-4 end-4">
              <span className="pill-badge badge-promo">
                {(ar ? product.promo_text_ar : product.promo_text) || t('menu.special_offer')}
              </span>
            </div>
          )}

          {/* Bottom info */}
          <div className="absolute inset-x-5 bottom-5">
            <p className="text-white/60 text-label mb-1" style={{ fontSize: '9px' }}>
              {product.promo_flag ? t('menu.limited_time') : t('menu.discover')}
            </p>
            <h2 className="font-display font-bold text-white text-[1.55rem] leading-tight tracking-tight drop-shadow-md">
              {ar ? product.name_ar : product.name}
            </h2>
            <div className="mt-3 glass rounded-xl px-4 py-2.5 flex items-center justify-between">
              <span className="text-white/80 text-label" style={{ fontSize: '9px' }}>
                {product.promo_flag ? t('menu.offer_ends') : t('menu.featured_now')}
              </span>
              <span className="font-body font-bold text-white text-sm">
                {product.promo_flag ? '05:59:45' : '✦ ✦ ✦'}
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav arrows — logical positioning */}
      {products.length > 1 && (
        <>
          <button onClick={() => go(ar ? 1 : -1)}
            className="absolute start-3 z-10 w-10 h-10 glass rounded-full flex items-center justify-center text-white active:scale-90 transition-transform"
            style={{ top: '45%', transform: 'translateY(-50%)' }} aria-label="Previous">
            <ChevronLeft size={18} className="rtl:rotate-180" />
          </button>
          <button onClick={() => go(ar ? -1 : 1)}
            className="absolute end-3 z-10 w-10 h-10 glass rounded-full flex items-center justify-center text-white active:scale-90 transition-transform"
            style={{ top: '45%', transform: 'translateY(-50%)' }} aria-label="Next">
            <ChevronRight size={18} className="rtl:rotate-180" />
          </button>
        </>
      )}

      {products.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3">
          {products.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-5 bg-menu-red' : 'w-1.5 bg-black/15'}`}
              aria-label={`Slide ${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  );
};

// ── Product Card ──────────────────────────────────────────
const ProductCard = ({ product, index, onOpen }: { product: Product; index: number; onOpen: () => void }) => {
  const { i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  return (
    <motion.div
      className="paper-card cursor-pointer group flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, ease: [0.19, 1, 0.22, 1] as [number,number,number,number], duration: 0.45 }}
      onClick={onOpen}
      whileTap={{ scale: 0.97 }}
    >
      <div className="relative overflow-hidden bg-menu-bg" style={{ aspectRatio: '4/5' }}>
        <img src={product.image_url} alt={ar ? product.name_ar : product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy" />
        {/* F&B badge on image */}
        {product.badge && (
          <div className="absolute top-3 start-3">
            <FBadge type={product.badge} />
          </div>
        )}
        {!product.badge && product.promo_flag && (
          <div className="absolute top-3 start-3">
            <span className="pill-badge badge-promo" style={{ fontSize: '7px' }}>
              {product.promo_text || '🔥'}
            </span>
          </div>
        )}
      </div>

      <div className="p-3.5 flex flex-col gap-1.5">
        <p className="text-label text-menu-subtle" style={{ fontSize: '8px' }}>
          {ar ? product.category_ar : product.category}
        </p>
        <h3 className="font-display font-bold text-[13px] text-menu-dark leading-tight line-clamp-1">
          {ar ? product.name_ar : product.name}
        </h3>
        <div className="flex justify-between items-center mt-0.5">
          <span className="font-body font-black text-sm text-menu-dark">{product.price.toFixed(2)}</span>
          <div className="w-8 h-8 rounded-full bg-menu-red text-white flex items-center justify-center shadow-soft flex-shrink-0">
            <span className="text-base font-bold leading-none">+</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ── Category Tab ──────────────────────────────────────────
const CategoryTab = ({ cat, active, onClick }: {
  cat: { id: string; name: string; name_ar: string; icon: string };
  active: boolean;
  onClick: () => void;
}) => {
  const { i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  return (
    <button
      onClick={onClick}
      style={{ minHeight: 40 }}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-body font-bold text-[11px] uppercase tracking-wider whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
        active ? 'bg-menu-dark text-white shadow-soft' : 'bg-transparent text-menu-gray/55 hover:text-menu-dark'
      }`}
    >
      <span className="text-sm leading-none">{cat.icon}</span>
      {ar ? cat.name_ar : cat.name}
    </button>
  );
};

// ── Main Page ─────────────────────────────────────────────
export const PremiumMenuPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cat, setCat] = useState('all');
  const [active, setActive] = useState<Product | null>(null);
  const [loaded, setLoaded] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    MockDB.getProducts().then((p) => { setProducts(p); setLoaded(true); });
  }, []);

  const filtered = cat === 'all' ? products : products.filter((p) => p.category.toLowerCase() === cat.toLowerCase());

  return (
    <>
      <div className="flex flex-col bg-menu-bg">
        {/* ── Page header ── */}
        <div className="px-5 pt-7 pb-5">
          <p className="text-label text-menu-subtle mb-2" style={{ fontSize: '9px' }}>{t('menu.welcome_back')}</p>
          <h2 className="font-display font-bold text-[2.2rem] leading-[1.0] tracking-tight text-menu-dark mb-2">
            {t('menu.daily_brew')}
          </h2>
          <p className="font-body text-sm text-menu-gray opacity-60 leading-relaxed" style={{ maxInlineSize: '80%' }}>
            {t('menu.tailored')}
          </p>
        </div>

        {/* ── Banner ── */}
        <section className="px-5">
          {loaded && products.length > 0 && (
            <HighlightBanner products={products.slice(0, 3)} onOpen={setActive} />
          )}
        </section>

        {/* ── Category tabs ── */}
        <div className="sticky z-30 bg-menu-bg/96 backdrop-blur-xl border-b border-menu-divider" style={{ top: 64 }}>
          <div className="px-5 py-3 flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((c) => (
              <CategoryTab key={c.id} cat={c} active={cat === c.id} onClick={() => setCat(c.id)} />
            ))}
            <div className="min-w-[32px] flex-shrink-0" />
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="p-5 pb-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cat}
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={() => setActive(p)} />
              ))}
              {loaded && filtered.length === 0 && (
                <motion.div className="col-span-2 py-24 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="text-3xl mb-3">☕</p>
                  <p className="font-display italic text-base opacity-35">{t('menu.brewing')}</p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {active && <DetailSheet product={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
};
