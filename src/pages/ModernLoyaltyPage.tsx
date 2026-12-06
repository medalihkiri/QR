import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Coffee, Check, Phone, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User, LoyaltyCard } from '../lib/MockDB';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const TrophyIcon = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 1 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export const ModernLoyaltyPage = () => {
  const [user, setUser]         = useState<User | null>(null);
  const [loyalty, setLoyalty]   = useState<LoyaltyCard | null>(null);
  const [phoneInput, setPhone]  = useState('');
  const [scanning, setScanning] = useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const ar = i18n.language === 'ar';

  useEffect(() => {
    const u = MockDB.getUser();
    setUser(u);
    if (u) setLoyalty(MockDB.getLoyalty(u.id));
  }, []);

  const handlePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length >= 8) {
      const u = MockDB.setUser(phoneInput);
      setUser(u); setLoyalty(MockDB.getLoyalty(u.id));
    }
  };

  const simulateScan = async () => {
    if (!user || scanning) return;
    setScanning(true);
    await new Promise((r) => setTimeout(r, 1200));
    const updated = MockDB.incrementLoyalty(user.id);
    setLoyalty({ ...updated });
    setScanning(false);
    if (updated.reward_claimed) {
      confetti({ particleCount: 160, spread: 100, origin: { y: 0.8 }, colors: ['#E31837', '#111', '#E8A020'] });
      setTimeout(() => {
        const reset = { ...updated, reward_claimed: false };
        setLoyalty(reset);
        localStorage.setItem(`loyalty_${user.id}`, JSON.stringify(reset));
      }, 5000);
    }
  };

  /* ── Login gate ── */
  if (!user || !loyalty) return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0a0a0a] flex flex-col items-center justify-center p-6">
      <button onClick={() => navigate(-1)}
        className="absolute w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-sm active:scale-90"
        style={{ top: 80, insetInlineStart: 20 }}>
        <ChevronLeft size={20} className="rtl:rotate-180 text-white" />
      </button>
      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
        <Phone size={26} className="text-[#E31837]" strokeWidth={1.5} />
      </div>
      <h2 className="font-black text-2xl text-white mb-2 tracking-tight text-center">{t('loyalty.sync')}</h2>
      <p className="text-white/60 text-sm text-center mb-8 max-w-[220px] leading-relaxed">{t('loyalty.sync_desc')}</p>
      <form onSubmit={handlePhone} className="w-full max-w-xs space-y-3">
        <input type="tel" placeholder={ar ? '٢١٦ ——  ——  ——' : '+216 — — — — —'} required
          className="w-full border border-white/10 bg-white/5 rounded-xl p-4 text-base text-center text-white placeholder:text-white/30 focus:outline-none focus:border-[#E31837] focus:ring-2 focus:ring-red-500/20"
          value={phoneInput} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit"
          className="w-full bg-[#E31837] text-white font-bold py-4 rounded-xl uppercase tracking-widest text-xs active:scale-[0.98]"
          style={{ minHeight: 52 }}>
          {t('loyalty.sync_btn')}
        </button>
      </form>
    </div>
  );

  const progress = Math.min((loyalty.points / 5) * 100, 100);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#0a0a0a] flex flex-col items-center p-6">
      {/* Nav */}
      <div className="w-full flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-sm active:scale-90">
          <ChevronLeft size={20} className="rtl:rotate-180 text-white" />
        </button>
        <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5">
          <span className="font-bold text-[10px] text-[#E31837] uppercase tracking-widest">{user.phone}</span>
        </div>
      </div>

      {/* Heading */}
      <h2 className="font-black text-4xl text-white tracking-tight text-center mb-1">
        {ar ? 'القهوة السادسة مجانية' : 'FREE 6TH CUP'}
      </h2>
      <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-8 text-center">{t('loyalty.loyalty_desc')}</p>

      {/* Dark loyalty card */}
      <div className="w-full max-w-[320px] bg-[#111] rounded-2xl p-6 relative overflow-hidden mb-8 shadow-xl mx-auto">
        {/* Glow */}
        <div className="absolute -top-12 -end-12 w-40 h-40 rounded-full pointer-events-none opacity-20"
          style={{ background: '#E31837', filter: 'blur(28px)' }} />

        {/* Card header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#E31837] flex items-center justify-center">
              <span className="font-black text-[10px] text-white">N</span>
            </div>
            <span className="font-black text-white text-sm tracking-tight">
              {ar ? 'نوكتا' : 'Nocta'}
            </span>
          </div>
          <span className="text-white/30 text-[8px] font-bold uppercase tracking-widest">{t('loyalty.vip')}</span>
        </div>

        {/* Stamps — dir=ltr for consistent L→R punch order */}
        <div className="grid grid-cols-3 gap-4 relative z-10 mb-5" dir="ltr">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: i < loyalty.points ? '#E31837' : 'rgba(255,255,255,0.06)',
                  boxShadow: i < loyalty.points ? '0 0 0 1px rgba(227,24,55,0.4)' : 'none',
                  scale: i < loyalty.points ? [1, 1.15, 1] : 1,
                }}
                transition={{ duration: 0.35 }}
                className={cn(
                  'w-14 h-14 flex items-center justify-center transition-colors duration-500',
                  i === 5 ? 'rounded-2xl border border-dashed border-white/14' : 'rounded-xl',
                )}
              >
                <AnimatePresence mode="wait">
                  {i < loyalty.points ? (
                    <motion.div key="c"
                      initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                      transition={{ type: 'spring', damping: 14, stiffness: 420 }}>
                      <Check size={20} className="text-white" strokeWidth={3} />
                    </motion.div>
                  ) : (
                    <Coffee key="cf" size={18}
                      className={i === 5 ? 'text-[#E31837] opacity-30' : 'text-white/20'}
                      strokeWidth={1.5} />
                  )}
                </AnimatePresence>
              </motion.div>
              <span className="text-white/25 font-bold" style={{ fontSize: '7px' }}>{i + 1}</span>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between mb-1.5">
            <span className="text-white/30 font-bold uppercase tracking-widest" style={{ fontSize: '7px' }}>
              {t('loyalty.progress_label')}
            </span>
            <span className="text-white/50 text-xs font-bold">{loyalty.points}/5</span>
          </div>
          <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
            <motion.div className="h-full bg-[#E31837] rounded-full"
              initial={{ width: 0 }} animate={{ width: `${progress}%` }}
              transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] }} />
          </div>
        </div>

        <div className="border-t border-white/8 pt-3 flex justify-between items-center">
          <span className="text-white/25 font-mono text-[9px] tracking-wider">{user.phone}</span>
          <span className="text-white/38 font-bold uppercase tracking-widest" style={{ fontSize: '7px' }}>
            {t('loyalty.free_cup')}
          </span>
        </div>

        {/* Reward overlay */}
        <AnimatePresence>
          {loyalty.reward_claimed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#E31837] flex flex-col items-center justify-center rounded-2xl z-30"
            >
              <TrophyIcon size={44} className="text-white mb-3" />
              <h3 className="font-black text-xl text-white mb-1 tracking-tight">{t('loyalty.reward_unlocked')}</h3>
              <p className="text-white/70 text-[9px] font-bold uppercase tracking-widest">{t('loyalty.show_cashier')}</p>
              <div className="mt-5 px-5 py-2 rounded-full border border-white/28 bg-white/10">
                <span className="text-white text-xs font-bold">{t('loyalty.valid_for')}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scan */}
      <div className="w-full max-w-xs flex flex-col items-center gap-3">
        {scanning ? (
          <div className="flex flex-col items-center gap-3">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}>
              <RefreshCw size={32} className="text-[#E31837]" strokeWidth={1.5} />
            </motion.div>
            <p className="text-[#E31837] text-[10px] font-bold uppercase tracking-widest animate-pulse">{t('loyalty.scanning')}</p>
          </div>
        ) : (
          <button onClick={simulateScan}
            className="w-full border border-white/20 bg-white/5 text-white font-bold py-4 rounded-xl uppercase tracking-widest text-xs active:scale-[0.98] shadow-lg"
            style={{ minHeight: 52 }}>
            {t('loyalty.simulate')}
          </button>
        )}
        <p className="text-center font-bold uppercase tracking-widest" style={{ fontSize: '8px', color: 'rgba(255,255,255,0.4)' }}>
          {t('loyalty.each_scan')}
        </p>
      </div>
    </div>
  );
};
