import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PremiumMenuPage } from './pages/PremiumMenuPage';
import { LandingPage } from './pages/LandingPage';
import { PremiumLoyaltyPage } from './pages/PremiumLoyaltyPage';
import { PremiumSpinPage } from './pages/PremiumSpinPage';
import { ModernMenuPage } from './pages/ModernMenuPage';
import { ModernLoyaltyPage } from './pages/ModernLoyaltyPage';
import { ModernSpinPage } from './pages/ModernSpinPage';
import { LanguageToggle } from './components/LanguageToggle';

// ── Loader ─────────────────────────────────────────────────
const Loader = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 1400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50 bg-menu-bg"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] as [number,number,number,number] }}
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-[20px] bg-menu-paper border border-menu-border flex items-center justify-center mb-5 shadow-med">
            <span className="font-display font-black text-3xl text-menu-red leading-none">N</span>
          </div>
          <h1 className="font-display font-black text-[2rem] tracking-[-0.03em] text-menu-dark leading-none">NOCTA</h1>
          <div className="w-8 h-[1.5px] bg-menu-red mt-3 mb-2 rounded-full" />
          <span className="text-label text-menu-subtle">EST. 2024</span>
        </motion.div>
        <motion.div
          className="w-40 h-[2px] rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.08)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            className="h-full bg-menu-red rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.15, ease: [0.4, 0, 0.2, 1] as [number,number,number,number], delay: 0.1 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

// ── App ────────────────────────────────────────────────────
function App() {
  const [loading, setLoading] = useState(() => !window.location.search.includes('instant=1'));
  const location = useLocation();
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const isMenuPage = location.pathname === '/menu' || location.pathname === '/modern/menu';

  // ── Apply RTL + lang attribute to <html> so CSS logical properties auto-mirror
  useEffect(() => {
    const root = document.documentElement;
    root.dir  = isRtl ? 'rtl' : 'ltr';
    root.lang = i18n.language;
    // Body class for font-family switching (arabic body font)
    document.body.classList.toggle('lang-ar', isRtl);
  }, [isRtl, i18n.language]);

  return (
    <div className="min-h-screen flex flex-col items-center bg-menu-bg bg-grain">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onDone={() => setLoading(false)} />
        ) : (
          <motion.div
            key="app"
            className="w-full max-w-[480px] min-h-screen flex flex-col bg-menu-paper shadow-hard overflow-hidden relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* ── Header ── */}
            <header
              className="sticky top-0 z-40 px-5 flex items-center justify-between bg-menu-paper/95 backdrop-blur-xl border-b border-menu-divider"
              style={{ height: 64, minHeight: 64 }}
            >
              {/* Logo — uses logical margin so it's always on the start side */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[9px] bg-[#161616] border border-menu-border flex items-center justify-center flex-shrink-0 shadow-xs">
                  <span className="font-display font-black text-sm text-menu-red leading-none">N</span>
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className="font-black text-[17px] text-menu-dark tracking-tight leading-none"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {isRtl ? 'نوكتا' : 'Nocta'}
                  </span>
                  <span className="text-label text-menu-red" style={{ fontSize: '7px' }}>
                    {isRtl ? 'منذ ٢٠٢٤' : 'EST. 2024'}
                  </span>
                </div>
              </div>
              <LanguageToggle />
            </header>

            {/* ── Main ── */}
            <main className="flex-grow">
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                  <Route path="/"               element={<LandingPage />} />
                  <Route path="/menu"           element={<PremiumMenuPage />} />
                  <Route path="/loyalty"        element={<PremiumLoyaltyPage />} />
                  <Route path="/spin"           element={<PremiumSpinPage />} />
                  <Route path="/modern/menu"    element={<ModernMenuPage />} />
                  <Route path="/modern/loyalty" element={<ModernLoyaltyPage />} />
                  <Route path="/modern/spin"    element={<ModernSpinPage />} />
                </Routes>
              </AnimatePresence>
            </main>

            {/* ── Footer (Menu pages only) ── */}
            {isMenuPage && (
              <footer className="px-6 py-10 text-center bg-menu-bg border-t border-menu-divider">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-[6px] bg-menu-dark flex items-center justify-center">
                    <span className="font-display font-black text-[10px] text-white leading-none">N</span>
                  </div>
                  <span className="font-display font-black text-lg text-menu-dark">
                    {isRtl ? 'نوكتا' : 'Nocta'}
                  </span>
                </div>
                <p className="text-label text-menu-subtle mt-2 mb-6" style={{ fontSize: '8px' }}>
                  {isRtl ? 'تجربة طازجة كل يوم' : 'Freshly Brewed Experience'}
                </p>
                <div className="flex justify-center gap-5 opacity-30">
                  <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" alt="Visa" className="h-4 object-contain grayscale" />
                  <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" alt="Mastercard" className="h-4 object-contain grayscale" />
                </div>
              </footer>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
