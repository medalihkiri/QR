import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] } },
};

type TileProps = {
  onClick: () => void;
  icon: string;
  label: string;
  sublabel?: string;
  accent?: boolean;
  dark?: boolean;
  full?: boolean;
};

const Tile = ({ onClick, icon, label, sublabel, accent, dark, full }: TileProps) => (
  <motion.button
    variants={item}
    onClick={onClick}
    whileTap={{ scale: 0.96 }}
    className={[
      'flex items-center gap-4 rounded-xl transition-all select-none border shadow-soft active:shadow-none',
      full ? 'w-full px-5 py-4' : 'flex-col justify-center py-6 px-4 items-center text-center',
      accent ? 'bg-menu-red border-menu-red text-[#080808]'
        : dark ? 'bg-[#161616] border-menu-border text-menu-dark hover:border-menu-red'
        : 'bg-menu-paper border-menu-border text-menu-dark hover:border-menu-red',
    ].filter(Boolean).join(' ')}
    style={{ minHeight: 72 }}
  >
    <span className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-70 leading-none">{icon}</span>
    <div className={`flex flex-col gap-0.5 ${full ? 'flex-1 text-start' : 'items-center'}`}>
      <span className="font-body font-bold text-[11px] uppercase tracking-[0.12em] leading-none" style={{ color: 'inherit' }}>
        {label}
      </span>
      {sublabel && (
        <span className="font-body text-[9px] uppercase tracking-widest font-medium opacity-65 leading-none mt-1" style={{ color: 'inherit' }}>
          {sublabel}
        </span>
      )}
    </div>
    {full && (
      /* Chevron flips automatically with dir=rtl via transform: scaleX(-1) via data-rtl on parent */
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="opacity-50 flex-shrink-0 rtl:rotate-180">
        <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
  </motion.button>
);

export const LandingPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const skipAnim = typeof window !== 'undefined' && window.location.search.includes('instant=1');

  return (
    <div className="min-h-[calc(100dvh-64px)] flex flex-col bg-menu-bg overflow-x-hidden">
      {/* ── Hero ── */}
      <motion.div
        initial={skipAnim ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: skipAnim ? 0 : 0.7, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] }}
        className="flex flex-col items-center pt-10 pb-8 px-6 text-center relative"
      >
        {/* Spotlight glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(232,90,42,0.12) 0%, transparent 72%)', marginTop: -48 }}
        />

        <motion.div
          initial={skipAnim ? false : { scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: skipAnim ? 0 : 0.6, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] }}
          className="relative w-20 h-20 bg-menu-paper border border-menu-border rounded-[22px] flex items-center justify-center mb-5 shadow-hard mx-auto"
        >
          <span className="font-display font-black text-3xl text-menu-red leading-none">N</span>
        </motion.div>

        <h1 className="font-body font-black text-[2.5rem] tracking-[-0.04em] text-menu-dark leading-[0.88] mb-2">
          {isRtl ? (
            <>نوكتا<br /><span className="text-menu-red">غيست</span></>
          ) : (
            <>NOCTA<br /><span className="text-menu-red">GUEST</span></>
          )}
        </h1>

        <div className="w-8 h-[1.5px] bg-menu-red rounded-full my-3" />

        <p className="text-label text-menu-subtle" style={{ fontSize: '9px' }}>
          {t('landing.concierge')}
        </p>
      </motion.div>

      {/* ── CTA Grid ── */}
      <motion.div
        variants={container}
        initial={skipAnim ? 'show' : 'hidden'}
        animate="show"
        className="flex flex-col gap-3 px-5 pb-10"
      >
        <div className="grid grid-cols-2 gap-3">
          <Tile
            onClick={() => navigate('/menu')}
            icon="01"
            label={t('landing.premium_menu')}
            sublabel={isRtl ? 'بريميوم' : 'Premium'}
            accent
          />
          <Tile
            onClick={() => navigate('/modern/menu')}
            icon="02"
            label={t('landing.modern_menu')}
            sublabel={isRtl ? 'عصري' : 'Modern'}
            dark
          />
        </div>

        <Tile
          onClick={() => navigate('/spin')}
          icon="03"
          label={t('landing.spin_to_win')}
          sublabel={isRtl ? 'جائزة يومية' : 'Daily prize'}
          full
        />

        <Tile
          onClick={() => navigate('/loyalty')}
          icon="04"
          label={t('landing.loyalty_card')}
          sublabel={isRtl ? 'السادسة مجانية' : '6th coffee free'}
          full
        />
      </motion.div>

      <motion.p
        className="mt-auto pb-8 text-center text-label text-menu-subtle opacity-40"
        style={{ fontSize: '8px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.9 }}
      >
        {t('landing.pure_taste')}
      </motion.p>
    </div>
  );
};
