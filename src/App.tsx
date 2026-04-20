import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MenuPage } from './pages/MenuPage';
import { LandingPage } from './pages/LandingPage';
import { SpinPage } from './pages/SpinPage';
import { LoyaltyPage } from './pages/LoyaltyPage';

// ── Splash Loader ──────────────────────────────────────────
const Loader = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'var(--color-chili)' }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 'clamp(4rem, 22vw, 6rem)',
          color: 'var(--color-inverse)',
          lineHeight: 0.88,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          margin: 0,
        }}
      >
        Nocta
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.3em', marginTop: 16 }}
      >
        Fait maison · Jamais congelé
      </motion.p>
      {/* Loading bar */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0.6 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.1, duration: 1.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: 4, background: 'rgba(255,255,255,0.5)', transformOrigin: 'left',
        }}
      />
    </motion.div>
  );
};

// ── Page wrapper with slide-in transition ──────────────────
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
    style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}
  >
    {children}
  </motion.div>
);

// ── Animated routes ────────────────────────────────────────
const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
        <Route path="/menu" element={<PageWrapper><MenuPage /></PageWrapper>} />
        <Route path="/spin" element={<PageWrapper><SpinPage /></PageWrapper>} />
        <Route path="/fidelite" element={<PageWrapper><LoyaltyPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

// ── Footer ─────────────────────────────────────────────────
const AppFooter = () => (
  <footer style={{ padding: '40px 24px 32px', textAlign: 'center', background: 'var(--color-charcoal)', borderTop: '4px solid var(--color-chili)' }}>
    <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, color: 'var(--color-inverse)', textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.9, margin: '0 0 8px' }}>
      Nocta
    </h2>
    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: '0.22em', marginBottom: 24 }}>
      L'expérience culinaire tunisienne
    </p>
    <div style={{ display: 'flex', justifyContent: 'center', gap: 20, opacity: 0.35 }}>
      <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" alt="Visa" style={{ height: 16, objectFit: 'contain', filter: 'invert(1)' }} />
      <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" alt="Mastercard" style={{ height: 16, objectFit: 'contain', filter: 'invert(1)' }} />
    </div>
    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.15em', marginTop: 24 }}>
      © 2026 Nocta · Tous droits réservés
    </p>
  </footer>
);

// ── App Root ───────────────────────────────────────────────
function AppShell() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', width: '100%' }}>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onDone={() => setLoading(false)} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{ width: '100%', minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--color-paper)' }}
          >
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
              <AnimatedRoutes />
            </main>
            <AppFooter />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
