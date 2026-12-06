import { useState, useEffect } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Trophy, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User } from '../lib/MockDB';
import confetti from 'canvas-confetti';
import { useTranslation } from 'react-i18next';

// ── Wheel config ──────────────────────────────────────────
const SEGMENTS_EN = ['Free Coffee', '5% Off',  'Try Again', 'Bonus Snack', 'Free Dessert'];
const SEGMENTS_AR = ['قهوة مجانية', 'خصم ٥٪', 'حاول ثانية', 'وجبة خفيفة', 'تحلية مجانية'];

// Premium colour pairs [bg, text]
const WEDGE_PAIRS: [string, string][] = [
  ['#D9231D', '#FFFFFF'],
  ['#FFFFFF', '#18100C'],
  ['#18100C', '#FFFFFF'],
  ['#F4F2EF', '#D9231D'],
  ['#D9231D', '#FFFFFF'],
];

const SEG_COUNT = 5;
const SEG_ANGLE = 360 / SEG_COUNT;

// ── SVG Wheel ─────────────────────────────────────────────
const SpinWheel = ({ controls }: { controls: ReturnType<typeof useAnimation> }) => {
  const { i18n } = useTranslation();
  const segs = i18n.language === 'ar' ? SEGMENTS_AR : SEGMENTS_EN;
  const cx = 140, cy = 140, r = 126;

  const polar = (angle: number, rad: number) => {
    const a = ((angle - 90) * Math.PI) / 180;
    return { x: cx + rad * Math.cos(a), y: cy + rad * Math.sin(a) };
  };

  const wedge = (i: number) => {
    const s = polar(i * SEG_ANGLE, r);
    const e = polar((i + 1) * SEG_ANGLE, r);
    return `M${cx},${cy} L${s.x},${s.y} A${r},${r},0,0,1,${e.x},${e.y} Z`;
  };

  return (
    <motion.svg
      animate={controls}
      width="280" height="280" viewBox="0 0 280 280"
      className="overflow-visible"
      style={{ willChange: 'transform', transformOrigin: '50% 50%', filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.18))' }}
    >
      {/* Glow rings */}
      <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="rgba(217,35,29,0.12)" strokeWidth="18" />
      <circle cx={cx} cy={cy} r={r + 3}  fill="none" stroke="rgba(255,255,255,0.9)"  strokeWidth="3" />

      {segs.map((seg, i) => {
        const [bg, fg] = WEDGE_PAIRS[i];
        const mid = (i + 0.5) * SEG_ANGLE;
        const tp  = polar(mid, r * 0.61);
        return (
          <g key={i}>
            <path d={wedge(i)} fill={bg} stroke="rgba(0,0,0,0.05)" strokeWidth="0.5" />
            {/* Divider line */}
            <line x1={cx} y1={cy} x2={polar(i * SEG_ANGLE, r).x} y2={polar(i * SEG_ANGLE, r).y}
              stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" />
            {/* Label */}
            <text
              x={tp.x} y={tp.y}
              textAnchor="middle" dominantBaseline="middle"
              transform={`rotate(${mid - 90}, ${tp.x}, ${tp.y})`}
              fill={fg} fontSize="8.5"
              fontFamily="Tajawal, Inter, sans-serif" fontWeight="800"
              style={{ userSelect: 'none' }}
            >
              {seg}
            </text>
          </g>
        );
      })}

      {/* Center cap */}
      <circle cx={cx} cy={cy} r={22} fill="white" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={7}  fill="#D9231D" />
    </motion.svg>
  );
};

// ── Page ──────────────────────────────────────────────────
export const PremiumSpinPage = () => {
  const [user, setUser]         = useState<User | null>(null);
  const [phoneInput, setPhone]  = useState('');
  const [isSpinning, setSpin]   = useState(false);
  const [result, setResult]     = useState<string | null>(null);
  const [totalRot, setTotalRot] = useState(0);
  const navigate  = useNavigate();
  const controls  = useAnimation();
  const { t, i18n } = useTranslation();
  const ar       = i18n.language === 'ar';
  const segs     = ar ? SEGMENTS_AR : SEGMENTS_EN;
  const tryAgain = ar ? 'حاول ثانية' : 'Try Again';
  const isWin    = result && result !== tryAgain;

  useEffect(() => { setUser(MockDB.getUser()); }, []);

  const handlePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length >= 8) setUser(MockDB.setUser(phoneInput));
  };

  const spin = async () => {
    if (!user || isSpinning) return;
    const today = new Date().toDateString();
    if (MockDB.getSpins(user.id).some((s) => new Date(s.timestamp).toDateString() === today)) {
      alert(t('spin.already_spun')); return;
    }
    setSpin(true); setResult(null);

    const extra  = 360 * (5 + Math.floor(Math.random() * 3));
    const segOff = Math.floor(Math.random() * SEG_COUNT);
    const target = extra + segOff * SEG_ANGLE + SEG_ANGLE / 2;
    const next   = totalRot + target;
    setTotalRot(next);

    const stopAngle = next % 360;
    const hit       = Math.floor(((360 - stopAngle + SEG_ANGLE / 2) % 360) / SEG_ANGLE);
    const winning   = segs[hit % SEG_COUNT];

    await controls.start({ rotate: next, transition: { duration: 4.8, ease: 'easeInOut' } });
    setSpin(false); setResult(winning);
    MockDB.addSpin(user.id, winning);

    if (winning !== tryAgain) {
      confetti({ particleCount: 160, spread: 90, origin: { y: 0.52 }, colors: ['#D9231D', '#F4F2EF', '#FFFFFF', '#18100C', '#E8A020'] });
    }
  };

  /* ── Login gate ── */
  if (!user) return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-menu-bg bg-grain">
      <button onClick={() => navigate(-1)} className="absolute btn-icon" style={{ top: 80, insetInlineStart: 20 }}>
        <ChevronLeft size={20} className="rtl:rotate-180" />
      </button>
      <div className="w-full max-w-sm flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-menu-paper shadow-med rounded-[24px] flex items-center justify-center mb-6 border border-menu-border">
          <Trophy size={28} className="text-menu-red" strokeWidth={1.5} />
        </div>
        <h2 className="text-serif-lg mb-3 text-menu-dark">{t('spin.member_access')}</h2>
        <p className="font-body text-sm text-menu-gray opacity-60 mb-8 max-w-[220px] leading-relaxed">
          {t('spin.member_desc')}
        </p>
        <form onSubmit={handlePhone} className="w-full space-y-3">
          <input type="tel" placeholder={ar ? '٢١٦ ——  ——  ——' : '+216 — — — — —'} required
            className="input-field" value={phoneInput} onChange={(e) => setPhone(e.target.value)} />
          <button type="submit" className="btn-primary w-full flex items-center justify-center">
            {t('spin.access_wheel')}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="p-6 flex flex-col items-center min-h-[calc(100vh-64px)] bg-menu-bg bg-grain overflow-x-hidden">
      {/* ── Nav ── */}
      <div className="w-full flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)} className="btn-icon">
          <ChevronLeft size={20} className="rtl:rotate-180" />
        </button>
        <div className="bg-menu-paper px-4 py-2 rounded-full border border-menu-border shadow-xs flex items-center gap-2">
          <Zap size={12} className="text-menu-red" />
          <span className="font-body text-[10px] text-menu-red font-black uppercase tracking-widest">{user.phone}</span>
        </div>
      </div>

      {/* ── Title ── */}
      <div className="text-center mb-6">
        <h2 className="text-serif-xl">
          {ar ? (<>أدر<br /><span className="text-menu-red italic">واربح</span></>) : (<>SPIN<br /><span className="text-menu-red italic">&amp; WIN</span></>)}
        </h2>
        <div className="w-8 h-[1.5px] bg-menu-red rounded-full mx-auto my-3" />
        <p className="text-label text-menu-subtle" style={{ fontSize: '9px' }}>{t('spin.test_luck')}</p>
      </div>

      {/* ── Wheel ── */}
      <div className="relative flex items-center justify-center mb-8">
        <div className="absolute z-20" style={{ top: -14, left: '50%', transform: 'translateX(-50%)' }}>
          <div className="w-5 h-7 bg-menu-red"
            style={{ clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)', filter: 'drop-shadow(0 3px 8px rgba(217,35,29,0.55))' }} />
        </div>
        {isSpinning && (
          <div className="absolute w-80 h-80 rounded-full border-2 border-menu-red/20 animate-ping"
            style={{ animationDuration: '1.5s' }} />
        )}
        <SpinWheel controls={controls} />
      </div>

      {/* ── Result / Button ── */}
      <AnimatePresence mode="wait">
        {result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.86, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className={`w-full max-w-sm bg-menu-paper rounded-[28px] shadow-hard border p-8 text-center ${isWin ? 'border-menu-red/20' : 'border-menu-border'}`}
          >
            <div className={`w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center ${isWin ? 'bg-menu-red' : 'bg-menu-bg'}`}>
              <Trophy size={24} className={isWin ? 'text-white' : 'text-menu-subtle'} strokeWidth={1.5} />
            </div>
            <p className={`text-label mb-2 ${isWin ? 'text-menu-red' : 'text-menu-subtle'}`} style={{ fontSize: '9px' }}>
              {isWin ? t('spin.congratulations') : t('spin.unlucky')}
            </p>
            <h3 className="font-display font-bold text-2xl text-menu-dark mb-6 tracking-tight">{result}</h3>
            <button onClick={() => setResult(null)} className="btn-secondary w-full flex items-center justify-center">
              {t('spin.done')}
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="spin-btn"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            onClick={spin} disabled={isSpinning}
            className="btn-primary px-14 flex items-center gap-3 disabled:opacity-40 disabled:pointer-events-none"
            whileTap={{ scale: 0.96 }}
          >
            {isSpinning ? (
              <><motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}>⟳</motion.span>{t('spin.spinning')}</>
            ) : t('spin.push_spin')}
          </motion.button>
        )}
      </AnimatePresence>

      <p className="mt-auto pt-8 pb-4 text-label text-menu-subtle opacity-40 text-center" style={{ fontSize: '8px' }}>
        {t('spin.one_spin')}
      </p>
    </div>
  );
};
