import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MenuPage } from './pages/MenuPage';
import { LandingPage } from './pages/LandingPage';
import { SpinPage } from './pages/SpinPage';
import { LoyaltyPage } from './pages/LoyaltyPage';

// ── Splash Loader ──────────────────────────────────────────
const Loader = ({ onDone }: { onDone: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const runPreload = async () => {
      // 1. Initial delay so loader isn't a mere flash if cached
      await new Promise(r => setTimeout(r, 400));
      if (!isMounted) return;
      setProgress(15);

      // 2. Wait for webfonts to be ready (prevents FOUT)
      await document.fonts.ready;
      if (!isMounted) return;
      setProgress(40);

      // 3. Preload all major hero images and textures
      const imagesToLoad = [
        'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=300',
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300',
        'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=300',
        'https://www.transparenttextures.com/patterns/stardust.png',
        '/qr-code.png' // user local asset
      ];

      let loadedCount = 0;
      const imgPromises = imagesToLoad.map(src => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const complete = () => {
            loadedCount++;
            if (isMounted) {
              // Scale from 40% to 90% based on image load operations
              setProgress(40 + Math.floor((loadedCount / imagesToLoad.length) * 50));
            }
            resolve();
          };
          img.onload = complete;
          img.onerror = complete;
          img.src = src;
        });
      });

      // We enforce a minimum time minimum of 2.2s total so the splash feels deliberate and premium
      const minTime = Object.keys(sessionStorage).includes('appLoaded') ? 0 : 2200; 
      const start = Date.now();
      
      await Promise.all(imgPromises);
      
      const elapsed = Date.now() - start;
      if (elapsed < minTime) {
        await new Promise(r => setTimeout(r, minTime - elapsed));
      }

      if (isMounted) {
        setProgress(100);
        sessionStorage.setItem('appLoaded', 'true');
        setTimeout(onDone, 350); // slight delay for user to see 100% bar
      }
    };

    runPreload();

    return () => { isMounted = false; };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden"
      style={{ background: 'var(--color-chili)' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
    >
      <div className="relative flex flex-col items-center justify-center z-10 w-full px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(4rem, 24vw, 7rem)',
            color: 'var(--color-inverse)',
            lineHeight: 0.88,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            margin: 0,
            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))'
          }}
        >
          Nocta
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ 
            color: 'var(--color-inverse)', 
            fontFamily: 'var(--font-mono)', 
            fontSize: 10, 
            textTransform: 'uppercase', 
            letterSpacing: '0.3em', 
            marginTop: 20,
            textAlign: 'center'
          }}
        >
          Fait maison · Jamais congelé
        </motion.p>
      </div>

      {/* Loading bar container */}
      <div 
        style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          width: 'min(200px, 60%)', height: 4, background: 'rgba(255,255,255,0.15)',
          borderRadius: 4, overflow: 'hidden'
        }}
      >
        {/* Dynamic progress bar */}
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeOut', duration: 0.3 }}
          style={{ height: '100%', background: 'var(--color-paper)', borderRadius: 4 }}
        />
      </div>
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

const AppFooter = () => (
  <footer style={{ padding: '24px 24px 24px', textAlign: 'center', background: 'var(--color-charcoal)', borderTop: '4px solid var(--color-chili)' }}>
    <a 
      href="https://wa.me/21656731471" 
      target="_blank" 
      rel="noopener noreferrer"
      className="press-scale inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-display font-bold uppercase tracking-widest px-6 py-3 mb-4 shadow-lg"
      style={{ letterSpacing: '0.05em', textDecoration: 'none', borderRadius: '4px' }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
      </svg>
      Nous Contacter
    </a>
    <div style={{ display: 'flex', justifyContent: 'center', gap: 20, opacity: 0.35 }}>
      <img src="https://cdn-icons-png.flaticon.com/512/349/349221.png" alt="Visa" style={{ height: 16, objectFit: 'contain', filter: 'invert(1)' }} />
      <img src="https://cdn-icons-png.flaticon.com/512/349/349228.png" alt="Mastercard" style={{ height: 16, objectFit: 'contain', filter: 'invert(1)' }} />
    </div>
    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.15em', marginTop: 16 }}>
      © 2026 Nocta · Tous droits réservés
    </p>
  </footer>
);

// ── App Root ───────────────────────────────────────────────
function AppShell() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const showFooter = location.pathname === '/' || location.pathname === '/menu';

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
            {showFooter && <AppFooter />}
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
