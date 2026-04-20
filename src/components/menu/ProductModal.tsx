import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { CyberButton } from '../CyberButton';
import { formatPrice } from '../../data/menu';

export interface ProductData {
  title: string;
  description: string;
  price: number;
  comboPrice?: number;
  comboName?: string;
  images: string[];
}

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductData | null;
}

export const ProductModal = ({ isOpen, onClose, product }: ProductModalProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) setActiveIndex(0);
  }, [isOpen, product]);

  const handleScroll = () => {
    if (!scrollRef.current || !product?.images.length) return;
    const idx = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth);
    if (idx !== activeIndex) setActiveIndex(idx);
  };

  const scrollTo = (idx: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({ left: idx * scrollRef.current.offsetWidth, behavior: 'smooth' });
  };

  if (!product) return null;

  const priceDiff = product.comboPrice ? product.comboPrice - product.price : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed inset-0 z-50 flex flex-col bg-paper mx-auto w-full shadow-2xl"
            style={{ maxWidth: 420, height: '100dvh' }}
          >
              {/* Contenu global */}
              <div className="flex-1 overflow-hidden flex flex-col relative w-full">
                {/* Bouton fermeture (facultatif en haut car on l'ajoute en bas, mais gardons un X discret pour l'UX Web) */}
                <button
                  onClick={onClose}
                  aria-label="Fermer"
                  className="press-scale absolute top-4 right-4 z-20 flex items-center justify-center bg-paper/80 backdrop-blur-sm border-2 border-ghost"
                  style={{ width: 40, height: 40, borderRadius: 9999 }}
                >
                  <X size={18} strokeWidth={2.5} color="var(--color-charcoal)" />
                </button>

                {/* Carrousel d'images */}
                <div className="relative w-full flex-1 bg-dough-dark min-h-0">
                <div
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="snap-scroll-x no-scrollbar w-full h-full"
                  style={{ scrollSnapType: 'x mandatory' }}
                >
                  {product.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${product.title} — photo ${i + 1}`}
                      className="shrink-0 w-full h-full object-cover"
                      style={{ scrollSnapAlign: 'start' }}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                </div>

                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() => scrollTo(activeIndex - 1)}
                      disabled={activeIndex === 0}
                      aria-label="Photo précédente"
                      className="press-scale absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center bg-paper border-2 border-ghost disabled:opacity-20"
                      style={{ width: 44, height: 44, borderRadius: 9999, fontSize: 24 }}
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => scrollTo(activeIndex + 1)}
                      disabled={activeIndex === product.images.length - 1}
                      aria-label="Photo suivante"
                      className="press-scale absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center bg-paper border-2 border-ghost disabled:opacity-20"
                      style={{ width: 44, height: 44, borderRadius: 9999, fontSize: 24 }}
                    >
                      ›
                    </button>
                    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                      {product.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => scrollTo(i)}
                          aria-label={`Photo ${i + 1}`}
                          style={{
                            width: i === activeIndex ? 20 : 6,
                            height: 4,
                            borderRadius: 9999,
                            background: i === activeIndex ? 'var(--color-chili)' : 'rgba(255,255,255,0.6)',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            transition: 'width 200ms ease',
                          }}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

                </div>

                {/* Contenu Texte */}
                <div className="px-5 pt-5 pb-5 shrink-0 bg-paper">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2
                    className="font-display font-bold uppercase text-charcoal leading-none flex-1"
                    style={{ fontSize: 'clamp(1.4rem, 7vw, 2rem)', lineHeight: 0.92 }}
                  >
                    {product.title}
                  </h2>
                  <span
                    className="font-display font-bold text-chili shrink-0"
                    style={{ fontSize: 20, lineHeight: 1 }}
                  >
                    {formatPrice(product.price)}
                  </span>
                </div>

                <p className="font-body text-stone leading-relaxed mb-3" style={{ fontSize: 13, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {product.description}
                </p>

                <div className="flex flex-col gap-1.5 mb-2">
                  {[
                    'Ingrédients frais · Jamais congelé',
                    'Préparé à la commande',
                    '~450 Kcal',
                  ].map((tag) => (
                    <div key={tag} className="flex items-center gap-2">
                      <span
                        className="w-[3px] h-[3px] rounded-full shrink-0"
                        style={{ background: 'var(--color-chili)' }}
                      />
                      <p className="font-mono text-stone uppercase" style={{ fontSize: 10, letterSpacing: '0.12em' }}>
                        {tag}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Barre d'actions avec retour */}
              <div className="shrink-0 px-4 pt-3 pb-6 border-t-2 border-ghost bg-paper z-20 flex gap-3">
                <button
                  onClick={onClose}
                  aria-label="Retour"
                  className="press-scale flex items-center justify-center bg-dough border-2 border-ghost text-charcoal shrink-0"
                  style={{ width: 56, height: 56 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
                </button>
                {product.comboPrice ? (
                  <div className="flex gap-3 flex-1">
                    <CyberButton
                      variant="outline"
                      onClick={onClose}
                      fullWidth={false}
                      className="flex-1 text-sm"
                    >
                      À la carte
                    </CyberButton>
                    <CyberButton
                      variant="primary"
                      onClick={onClose}
                      fullWidth={false}
                      className="flex-1 text-sm flex-col gap-0"
                    >
                      <span>{product.comboName || 'En Menu'}</span>
                      <span style={{ fontSize: 11, opacity: 0.8, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                        +{formatPrice(priceDiff)}
                      </span>
                    </CyberButton>
                  </div>
                ) : (
                  <CyberButton variant="primary" onClick={onClose} className="flex-1">
                    Commander — {formatPrice(product.price)}
                  </CyberButton>
                )}
              </div>
            </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
