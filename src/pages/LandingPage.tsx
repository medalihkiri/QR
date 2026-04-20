import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, RotateCcw, Stamp, QrCode, X } from 'lucide-react';

interface NavCardProps {
  icon: React.ReactNode;
  label: string;
  sub: string;
  onClick: () => void;
  primary?: boolean;
}

const NavCard = ({ icon, label, sub, onClick, primary }: NavCardProps) => (
  <motion.button
    whileTap={{ scale: 0.97 }}
    onClick={onClick}
    className="press-scale w-full text-left flex items-center gap-5 border-b-2 border-ghost"
    style={{
      minHeight: 70,
      padding: '12px 20px',
      background: primary ? 'var(--color-chili)' : 'var(--color-paper)',
      borderBottom: '2px solid var(--color-ghost)',
    }}
    aria-label={label}
  >
    {/* Icon block */}
    <div
      style={{
        width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        background: primary ? 'rgba(255,255,255,0.15)' : 'var(--color-dough)',
        color: primary ? 'var(--color-inverse)' : 'var(--color-chili)',
      }}
    >
      {icon}
    </div>

    {/* Labels */}
    <div style={{ flex: 1 }}>
      <p
        style={{
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18,
          textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1,
          color: primary ? 'var(--color-inverse)' : 'var(--color-charcoal)',
          margin: '0 0 4px',
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: 'var(--font-mono)', fontSize: 9, textTransform: 'uppercase',
          letterSpacing: '0.18em', lineHeight: 1,
          color: primary ? 'rgba(255,255,255,0.65)' : 'var(--color-stone)',
          margin: 0,
        }}
      >
        {sub}
      </p>
    </div>

    {/* Arrow */}
    <span
      style={{
        fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1,
        color: primary ? 'rgba(255,255,255,0.6)' : 'var(--color-ghost)',
      }}
    >
      →
    </span>
  </motion.button>
);

export const LandingPage = () => {
  const navigate = useNavigate();
  const [isQrOpen, setIsQrOpen] = useState(false);

  return (
    <>
    <div className="w-full flex flex-col" style={{ minHeight: '80vh' }}>

      {/* ── Hero identity block ─────────────────────── */}
      <div
        style={{
          padding: '32px 24px 20px',
          background: 'var(--color-charcoal)',
          borderBottom: '4px solid var(--color-chili)',
        }}
      >
        {/* Logotype */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 9, textTransform: 'uppercase',
              letterSpacing: '0.28em', color: 'var(--color-chili)',
              marginBottom: 8,
            }}
          >
            Bienvenue chez
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 'clamp(3.5rem, 18vw, 5rem)',
              color: 'var(--color-inverse)',
              textTransform: 'uppercase',
              lineHeight: 0.88,
              letterSpacing: '-0.02em',
              margin: '0 0 20px',
            }}
          >
            Nocta
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-mono)', fontSize: 10, textTransform: 'uppercase',
              letterSpacing: '0.18em', color: 'rgba(255,255,255,0.45)',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: 16,
            }}
          >
            Fait maison · Jamais congelé · Authentiquement tunisien
          </p>
        </motion.div>
      </div>

      {/* ── Navigation cards ───────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        style={{ flex: 1 }}
      >
        <NavCard
          primary
          icon={<UtensilsCrossed size={22} />}
          label="Voir la Carte"
          sub="Sandwichs · Entrées · Boissons"
          onClick={() => navigate('/menu')}
        />
        <NavCard
          icon={<RotateCcw size={22} />}
          label="Roue des Récompenses"
          sub="Tentez votre chance · Une fois par jour"
          onClick={() => navigate('/spin')}
        />
        <NavCard
          icon={<Stamp size={22} />}
          label="Carte Fidélité"
          sub="5 visites = 1 cadeau offert"
          onClick={() => navigate('/fidelite')}
        />
        <NavCard
          icon={<QrCode size={22} />}
          label="Partager le QR"
          sub="Scanner & Partager"
          onClick={() => setIsQrOpen(true)}
        />
      </motion.div>
    </div>

      <AnimatePresence>
        {isQrOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(26,26,26,0.85)', backdropFilter: 'blur(5px)' }}
            onClick={() => setIsQrOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-[360px] bg-paper flex flex-col justify-center relative overflow-hidden shadow-2xl border-4 border-charcoal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsQrOpen(false)}
                aria-label="Fermer"
                className="press-scale absolute top-3 right-3 z-20 flex items-center justify-center bg-paper border-2 border-ghost"
                style={{ width: 44, height: 44, borderRadius: 9999 }}
              >
                <X size={20} color="var(--color-charcoal)" strokeWidth={2.5} />
              </button>

              <div className="px-5 pt-8 pb-8 flex flex-col items-center">
                <h3 className="font-display font-bold text-3xl uppercase text-charcoal mb-1">
                  Scanner
                </h3>
                <p className="font-mono text-chili text-[10px] font-bold uppercase tracking-widest text-center mb-6">
                  Partager Nocta
                </p>

                <div className="w-full aspect-square bg-white border-2 border-ghost p-1.5 flex items-center justify-center overflow-hidden">
                  {/* The QR code image should be placed in the /public folder and named qr-code.png */}
                  <img 
                    src="/qr-code.png" 
                    alt="QR Code Nocta" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZDRjZWNjIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHJlY3QgeD0iMyIgeT0iMyIgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiByeD0iMiIgcnk9IjIiLz48bGluZSB4MT0iOSIgeTE9IjkiIHgyPSIxNSIgeTI9IjE1Ii8+PGxpbmUgeDE9IjE1IiB5MT0iOSIgeDI9IjkiIHkyPSIxNSIvPjwvc3ZnPg=='; // fallback cross
                    }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
