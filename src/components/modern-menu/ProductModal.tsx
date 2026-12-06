import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { CyberButton } from '../CyberButton';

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

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle scroll to update dots
  const handleScroll = () => {
    if (!scrollRef.current || !product?.images.length) return;
    const scrollPosition = scrollRef.current.scrollLeft;
    const itemWidth = scrollRef.current.offsetWidth;
    const newIndex = Math.round(scrollPosition / itemWidth);
    
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  const scrollNext = () => {
    if (!scrollRef.current || !product?.images.length) return;
    const nextIndex = Math.min(activeIndex + 1, product.images.length - 1);
    const itemWidth = scrollRef.current.offsetWidth;
    scrollRef.current.scrollTo({ left: nextIndex * itemWidth, behavior: 'smooth' });
  };

  const scrollPrev = () => {
    if (!scrollRef.current || !product?.images.length) return;
    const prevIndex = Math.max(activeIndex - 1, 0);
    const itemWidth = scrollRef.current.offsetWidth;
    scrollRef.current.scrollTo({ left: prevIndex * itemWidth, behavior: 'smooth' });
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-text-heading/80 z-50 flex items-end justify-center sm:items-center sm:p-4 backdrop-blur-sm"
            onClick={onClose}
          >
            {/* Modal Container */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 240, mass: 0.8 }}
              className="w-full max-w-[480px] bg-paper-white sm:rounded-2xl rounded-t-2xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-paper-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-text-heading shadow-sm border border-text-muted/10 hover:bg-off-white transition-colors"
                aria-label="Close modal"
              >
                <X size={20} strokeWidth={2.5} />
              </button>

              {/* Scrollable Area */}
              <div className="flex-1 overflow-y-auto">
                {/* Image Carousel */}
                <div className="relative w-full aspect-square bg-off-white shrink-0 group">
                  <div 
                    ref={scrollRef}
                    className="w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                    onScroll={handleScroll}
                  >
                    {product.images.map((img, i) => (
                      <img 
                        key={i}
                        src={img} 
                        alt={`${product.title} - Image ${i+1}`} 
                        className="w-full h-full object-cover shrink-0 snap-center"
                        loading={i === 0 ? 'eager' : 'lazy'}
                      />
                    ))}
                  </div>

                  {/* Carousel Controls */}
                  {product.images.length > 1 && (
                    <>
                      <button 
                        onClick={scrollPrev}
                        className="absolute start-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-paper-white/80 rounded-full flex items-center justify-center text-text-heading opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
                        disabled={activeIndex === 0}
                      >
                        <ChevronLeft size={16} className="rtl:rotate-180" />
                      </button>
                      <button 
                        onClick={scrollNext}
                        className="absolute end-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-paper-white/80 rounded-full flex items-center justify-center text-text-heading opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
                        disabled={activeIndex === product.images.length - 1}
                      >
                        <ChevronRight size={16} className="rtl:rotate-180" />
                      </button>

                      {/* Dots Indicator */}
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                        {product.images.map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-6 bg-primary' : 'w-1.5 bg-paper-white/60'}`} 
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h2 className="font-display text-2xl font-black text-text-heading uppercase tracking-wide leading-tight">
                      {product.title}
                    </h2>
                    <span className="font-display text-2xl font-bold text-primary shrink-0">${product.price.toFixed(2)}</span>
                  </div>
                  
                  <div className="prose prose-sm font-body text-text-body mb-8 leading-relaxed">
                    <p>{product.description}</p>
                    
                    {/* Mock additional details */}
                    <ul className="mt-4 space-y-2 text-sm text-text-muted">
                      <li className="flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                         Locally sourced ingredients
                      </li>
                      <li className="flex items-center gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
                         Made fresh to order
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Fixed Bottom Action Bar */}
              <div className="p-4 bg-paper-white border-t border-text-muted/10 shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
                {product.comboPrice ? (
                   <div className="flex gap-3">
                     <button className="flex-1 py-3 px-4 border-2 border-primary text-primary font-display font-medium uppercase tracking-wide rounded-lg hover:bg-primary/5 transition-colors">
                        Add Item
                     </button>
                      <button className="flex-1 bg-primary text-text-inverse py-3 px-4 rounded-lg font-display font-bold uppercase tracking-wide flex flex-col items-center justify-center hover:bg-primary-dark transition-colors">
                        <span>{product.comboName || 'Make Combo'}</span>
                        <span className="text-xs opacity-90">+${(product.comboPrice - product.price).toFixed(2)}</span>
                     </button>
                   </div>
                ) : (
                  <CyberButton onClick={() => {}} className="py-4 text-lg">
                    Add to Order - ${product.price.toFixed(2)}
                  </CyberButton>
                )}
              </div>

            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
