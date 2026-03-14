import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MockDB, CATEGORIES } from '../lib/MockDB';
import type { Product } from '../lib/MockDB';
import { ChevronLeft, ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export const MenuPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    MockDB.getProducts().then(setProducts);
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const spotlightProducts = products.filter(p => p.promo_flag).slice(0, 3);

  return (
    <div className="flex flex-col h-full">
      {/* Spotlight Carousel */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-ash rounded-full transition-colors">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl">Spotlight</h2>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
          {spotlightProducts.map((product) => (
            <motion.div 
              key={product.id}
              className="min-w-[280px] h-[180px] bg-void border border-ash relative overflow-hidden snap-center group"
              whileHover={{ borderColor: '#FF0033' }}
            >
              <img src={product.image_url} alt={product.name} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 mb-1">
                  <Star size={12} className="text-crimson fill-crimson" />
                  <span className="text-micro-xs text-crimson font-bold">{product.promo_text}</span>
                </div>
                <h3 className="text-lg leading-tight">{product.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-6 flex gap-2 overflow-x-auto no-scrollbar border-b border-ash mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={cn(
              "py-3 px-4 text-data-sm flex items-center gap-2 whitespace-nowrap transition-all border-b-2",
              selectedCategory === cat.id ? "border-crimson text-ghost" : "border-transparent text-muted"
            )}
          >
            <span>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="px-6 grid grid-cols-2 gap-4 pb-12">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={product.id}
              className="bg-charcoal border border-ash p-3 flex flex-col group cursor-pointer hover:border-crimson transition-colors"
            >
              <div className="aspect-square bg-void mb-3 overflow-hidden relative">
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                {product.promo_flag && (
                  <div className="absolute top-2 right-2 bg-crimson text-charcoal text-[10px] font-bold px-1.5 py-0.5 uppercase">
                    PROMO
                  </div>
                )}
              </div>
              <h4 className="text-sm mb-1 truncate">{product.name}</h4>
              <div className="flex justify-between items-center mt-auto">
                <span className="text-data-sm text-crimson font-bold">${product.price.toFixed(2)}</span>
                <button className="p-1.5 bg-ash hover:bg-crimson hover:text-charcoal transition-colors">
                  <ShoppingCart size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
