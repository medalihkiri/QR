import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User } from '../lib/MockDB';
import confetti from 'canvas-confetti';

const SEGMENTS_EN = ['Free Coffee', '5% Off',  'Try Again', 'Bonus Snack', 'Free Dessert'];
const SEGMENTS_AR = ['قهوة مجانية', 'خصم ٥٪', 'حاول ثانية', 'وجبة خفيفة', 'تحلية مجانية'];

const SEG_COUNT = 5;
const SEG_ANGLE = 360 / SEG_COUNT;
const COLORS = ['#E31837', '#111111', '#C0392B', '#2C2C2C', '#E31837'];

const SpinWheelSVG = ({ controls }: { controls: ReturnType<typeof useAnimation> }) => {
  const { i18n } = useTranslation();
  const segs = i18n.language === 'ar' ? SEGMENTS_AR : SEGMENTS_EN;
  const cx = 130, cy = 130, r = 116;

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
      width="260" height="260" viewBox="0 0 260 260"
      className="overflow-visible"
      style={{ willChange: 'transform', transformOrigin: '50% 50%', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.2))' }}
    >
      <circle cx={cx} cy={cy} r={r + 8}  fill="none" stroke="#E31837" strokeWidth="14" opacity="0.1" />
      <circle cx={cx} cy={cy} r={r + 1.5} fill="none" stroke="#E31837" strokeWidth="2" opacity="0.4" />
      {segs.map((seg, i) => {
        const mid = (i + 0.5) * SEG_ANGLE;
        const tp  = polar(mid, r * 0.62);
        return (
          <g key={i}>
            <path d={wedge(i)} fill={COLORS[i]} />
            <line x1={cx} y1={cy} x2={polar(i * SEG_ANGLE, r).x} y2={polar(i * SEG_ANGLE, r).y}
              stroke="rgba(0,0,0,0.18)" strokeWidth="0.7" />
            <text
              x={tp.x} y={tp.y} textAnchor="middle" dominantBaseline="middle"
              transform={`rotate(${mid - 90}, ${tp.x}, ${tp.y})`}
              fill="white" fontSize="8.5"
              fontFamily="Tajawal, Inter, sans-serif" fontWeight="800"
              style={{ userSelect: 'none' }}>
              {seg}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={18} fill="#111" />
      <circle cx={cx} cy={cy} r={6}  fill="#E31837" />
    </motion.svg>
  );
};

export const ModernSpinPage = () => {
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
      confetti({ particleCount: 130, spread: 85, origin: { y: 0.55 }, colors: ['#E31837', '#111', '#FFFFFF', '#E8A020'] });
    }
  };

  if (!user) return (
    <div className="min-h-[calc(100vh-64px)] bg-white flex flex-col items-center justify-center p-6">
      <button onClick={() => navigate(-1)}
        className="absolute w-11 h-11 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm active:scale-90"
        style={{ top: 80, insetInlineStart: 20 }}>
        <ChevronLeft size={20} className="rtl:rotate-180" />
      </button>
      <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6 border border-red-100">
        <Trophy size={26} className="text-[#E31837]" strokeWidth={1.5} />
      </div>
      <h2 className="font-black text-2xl text-[#111] mb-2 tracking-tight">{t('spin.member_access')}</h2>
      <p className="text-[#666] text-sm text-center mb-8 max-w-[220px] leading-relaxed">{t('spin.member_desc')}</p>
      <form onSubmit={handlePhone} className="w-full max-w-xs space-y-3">
        <input type="tel" placeholder={ar ? '٢١٦ ——  ——  ——' : '+216 — — — — —'} required
          className="w-full border border-gray-200 rounded-xl p-4 text-base text-center focus:outline-none focus:border-[#E31837] focus:ring-2 focus:ring-red-100"
          value={phoneInput} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit"
          className="w-full bg-[#E31837] text-white font-bold py-4 rounded-xl uppercase tracking-widest text-xs active:scale-[0.98]"
          style={{ minHeight: 52 }}>
          {t('spin.access_wheel')}
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-white flex flex-col items-center p-6 overflow-x-hidden">
      <div className="w-full flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm active:scale-90">
          <ChevronLeft size={20} className="rtl:rotate-180" />
        </button>
        <div className="px-4 py-2 rounded-full border border-gray-100 bg-gray-50">
          <span className="font-bold text-[10px] text-[#E31837] uppercase tracking-widest">{user.phone}</span>
        </div>
      </div>

      <h2 className="font-black text-4xl text-[#111] tracking-tight text-center mb-1">
        {ar ? 'دور واربح' : 'SPIN & WIN'}
      </h2>
      <p className="text-[#888] text-xs font-bold uppercase tracking-widest mb-8 text-center">{t('spin.test_luck')}</p>

      <div className="relative mb-8">
        <div className="absolute z-20" style={{ top: -12, left: '50%', transform: 'translateX(-50%)' }}>
          <div className="w-4 h-6 bg-[#E31837]"
            style={{ clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)', filter: 'drop-shadow(0 2px 5px rgba(227,24,55,0.45))' }} />
        </div>
        {isSpinning && (
          <div className="absolute -inset-4 rounded-full border-2 border-red-200 animate-ping" style={{ animationDuration: '1.5s' }} />
        )}
        <SpinWheelSVG controls={controls} />
      </div>

      <AnimatePresence mode="wait">
        {result ? (
          <motion.div key="result"
            initial={{ opacity: 0, scale: 0.88, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="w-full max-w-xs bg-white border border-gray-100 rounded-2xl shadow-lg p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 mx-auto mb-4 flex items-center justify-center">
              <Trophy size={22} className="text-[#E31837]" strokeWidth={1.5} />
            </div>
            <p className="text-xs font-bold text-[#E31837] uppercase tracking-widest mb-1">
              {result !== tryAgain ? t('spin.congratulations') : t('spin.unlucky')}
            </p>
            <h3 className="text-2xl font-black text-[#111] mb-5 tracking-tight">{result}</h3>
            <button onClick={() => setResult(null)}
              className="w-full bg-[#111] text-white font-bold py-3.5 rounded-xl uppercase tracking-widest text-xs active:scale-[0.98]">
              {t('spin.done')}
            </button>
          </motion.div>
        ) : (
          <motion.button key="spin" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            onClick={spin} disabled={isSpinning}
            className="bg-[#E31837] text-white font-black py-4 px-10 rounded-xl uppercase tracking-widest text-sm disabled:opacity-40 active:scale-[0.97] shadow-lg"
            style={{ minHeight: 52 }}>
            {isSpinning ? t('spin.spinning') : t('spin.push_spin')}
          </motion.button>
        )}
      </AnimatePresence>

      <p className="mt-auto pt-8 text-[8px] font-bold uppercase tracking-widest text-gray-300 text-center pb-4">
        {t('spin.one_spin')}
      </p>
    </div>
  );
};
