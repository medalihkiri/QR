import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UtensilsCrossed, RotateCcw, Stamp } from 'lucide-react';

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
      minHeight: 80,
      padding: '18px 20px',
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

  return (
    <div className="w-full flex flex-col" style={{ minHeight: '80vh' }}>

      {/* ── Hero identity block ─────────────────────── */}
      <div
        style={{
          padding: '52px 24px 40px',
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
      </motion.div>

      {/* ── Bottom marquee strip ─────────────────── */}
      <div
        className="overflow-hidden bg-chili"
        style={{ minHeight: 32 }}
        aria-hidden="true"
      >
        <div className="ticker-track py-[7px]">
          {[
            '🔥 Ouvert 7j/7',
            '⭐ Fricassé maison',
            '🌶️ Harissa maison',
            '📍 Tunis · Sfax · Sousse',
            '🔥 Ouvert 7j/7',
            '⭐ Fricassé maison',
            '🌶️ Harissa maison',
            '📍 Tunis · Sfax · Sousse',
          ].map((item, i) => (
            <span
              key={i}
              className="font-mono text-inverse font-bold uppercase tracking-widest px-8 whitespace-nowrap"
              style={{ fontSize: 10 }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
