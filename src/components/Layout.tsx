import { useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LanguageToggle } from './LanguageToggle';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
    
    // Apply specific styles for Arabic font if needed, 
    // though DM Sans/Playfair usually handle it okay, 
    // we want to ensure it looks premium.
    if (isRtl) {
      document.body.classList.add('font-arabic');
    } else {
      document.body.classList.remove('font-arabic');
    }
  }, [isRtl, i18n.language]);

  return (
    <div className={`min-h-screen bg-void flex flex-col items-center ${isRtl ? 'font-arabic' : ''}`}>
      <div className="w-full max-w-[480px] min-h-screen bg-charcoal shadow-2xl relative flex flex-col">
        {/* Top Header */}
        <header className="p-6 flex justify-between items-center bg-void/50 backdrop-blur-sm sticky top-0 z-50 border-b border-ash">
          <div className="font-bold tracking-tighter text-xl uppercase">
            Nocta <span className="text-crimson">QR</span>
          </div>
          <LanguageToggle />
        </header>

        <main className="flex-grow relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="p-8 text-center bg-ash/30">
          <p className="text-micro-xs mb-2">Powered by Nocta</p>
          <div className="w-8 h-[1px] bg-crimson mx-auto"></div>
        </footer>
      </div>
    </div>
  );
};
