import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Coffee, Check, Phone, RefreshCw, Trophy, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User, LoyaltyCard } from '../lib/MockDB';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';
import { useTranslation } from 'react-i18next';

// ── Stamp Slot ────────────────────────────────────────────
const Stamp = ({ filled, isLast, index }: { filled: boolean; isLast: boolean; index: number }) => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        initial={false}
        animate={{
          backgroundColor: filled ? '#D9231D' : isLast ? 'rgba(217,35,29,0.07)' : 'rgba(255,255,255,0.07)',
          boxShadow: filled
            ? '0 0 0 1.5px rgba(217,35,29,0.4), 0 4px 14px rgba(217,35,29,0.28)'
            : 'inset 0 0 0 1px rgba(255,255,255,0.09)',
          scale: filled ? [1, 1.14, 1] : 1,
        }}
        transition={{ duration: 0.38 }}
        className={cn(
          'w-[52px] h-[52px] rounded-[14px] flex items-center justify-center transition-colors duration-500',
          isLast && !filled && 'border border-dashed border-white/18',
        )}
      >
        <AnimatePresence mode="wait">
          {filled ? (
            <motion.div key="c"
              initial={{ scale: 0, rotate: -25 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 420 }}>
              <Check size={22} className="text-white" strokeWidth={3} />
            </motion.div>
          ) : (
            <Coffee key="cf" size={20}
              className={cn('transition-opacity', isLast ? 'text-menu-red opacity-30' : 'text-white/25')}
              strokeWidth={1.5} />
          )}
        </AnimatePresence>
      </motion.div>
      <span className="text-white/28 font-body font-bold uppercase tracking-widest" style={{ fontSize: '7px' }}>
        {t('loyalty.slot')} {index + 1}
      </span>
    </div>
  );
};

// ── Apple Wallet Card ─────────────────────────────────────
const WalletCard = ({ loyalty, user }: { loyalty: LoyaltyCard; user: User }) => {
  const { t } = useTranslation();
  const progress = Math.min((loyalty.points / 5) * 100, 100);

  return (
    <div className="wallet-card w-full max-w-[340px] mx-auto p-6 relative overflow-hidden">
      {/* Radial glows */}
      <div className="absolute -top-16 -end-16 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(217,35,29,0.28) 0%, transparent 72%)' }} />
      <div className="absolute -bottom-12 -start-12 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)' }} />

      {/* ── Card header ── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-[7px] bg-menu-red flex items-center justify-center">
              <span className="font-display font-black text-[11px] text-white leading-none">N</span>
            </div>
            <span className="font-display font-black text-white text-sm tracking-tight">Nocta</span>
          </div>
          <p className="text-white/38 font-body font-bold uppercase tracking-widest" style={{ fontSize: '8px' }}>
            {t('loyalty.vip')}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-0.5">
            {[0,1,2].map((i) => <Star key={i} size={9} className="text-menu-red fill-menu-red" />)}
          </div>
          <p className="text-white/28 font-body font-bold tracking-widest uppercase" style={{ fontSize: '7px' }}>MEMBER</p>
        </div>
      </div>

      {/* ── Stamp grid — dir=ltr so punch order is always L→R visually ── */}
      <div className="grid grid-cols-3 gap-y-4 gap-x-3 justify-items-center mb-6 relative z-10" dir="ltr">
        {Array.from({ length: 6 }).map((_, i) => (
          <Stamp key={i} filled={i < loyalty.points} isLast={i === 5} index={i} />
        ))}
      </div>

      {/* ── Progress bar ── */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/38 font-body font-bold uppercase tracking-widest" style={{ fontSize: '7px' }}>
            {t('loyalty.progress_label')}
          </span>
          <span className="text-white/55 font-body font-bold text-xs">{loyalty.points}/5</span>
        </div>
        <div className="h-[3px] bg-white/10 rounded-full overflow-hidden">
          <motion.div className="h-full bg-menu-red rounded-full"
            initial={{ width: 0 }} animate={{ width: `${progress}%` }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] as [number,number,number,number] }} />
        </div>
      </div>

      {/* ── Card footer ── */}
      <div className="flex items-center justify-between border-t border-white/8 pt-4">
        <span className="text-white/28 font-mono text-[9px] tracking-wider">{user.phone}</span>
        <span className="text-white/42 font-body font-bold uppercase tracking-widest" style={{ fontSize: '7px' }}>
          {t('loyalty.free_cup')}
        </span>
      </div>

      {/* ── Reward overlay ── */}
      <AnimatePresence>
        {loyalty.reward_claimed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 280 }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 rounded-[24px]"
            style={{ background: 'linear-gradient(145deg, #D9231D, #A8180D)' }}
          >
            <motion.div animate={{ y: [0,-5,0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
              <Trophy size={48} className="text-white mb-4" strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-display font-bold text-2xl text-white tracking-tight mb-1">{t('loyalty.reward_unlocked')}</h3>
            <p className="text-white/70 font-body font-bold uppercase tracking-widest" style={{ fontSize: '9px' }}>{t('loyalty.show_cashier')}</p>
            <div className="mt-6 px-5 py-2.5 rounded-full border border-white/28 bg-white/10">
              <span className="text-white font-body font-bold text-xs">{t('loyalty.valid_for')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────
export const PremiumLoyaltyPage = () => {
  const [user, setUser]       = useState<User | null>(null);
  const [loyalty, setLoyalty] = useState<LoyaltyCard | null>(null);
  const [phone, setPhone]     = useState('');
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
    if (phone.length >= 8) {
      const u = MockDB.setUser(phone);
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
      confetti({ particleCount: 200, spread: 110, origin: { y: 0.72 }, colors: ['#D9231D', '#F4F2EF', '#FFFFFF', '#E8A020'] });
      setTimeout(() => {
        const reset = { ...updated, reward_claimed: false };
        setLoyalty(reset);
        localStorage.setItem(`loyalty_${user.id}`, JSON.stringify(reset));
      }, 5500);
    }
  };

  /* ── Login gate ── */
  if (!user || !loyalty) return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-menu-dark">
      <button onClick={() => navigate(-1)} className="absolute w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white active:scale-95" style={{ top: 80, insetInlineStart: 20 }}>
        <ChevronLeft size={20} className="rtl:rotate-180" />
      </button>
      <div className="w-full max-w-sm flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-white/5 shadow-med rounded-[24px] flex items-center justify-center mb-6 border border-white/10">
          <Phone size={26} className="text-white" strokeWidth={1.5} />
        </div>
        <h2 className="text-serif-lg text-white mb-3">{t('loyalty.sync')}</h2>
        <p className="font-body text-sm text-white/60 mb-8 max-w-[220px] leading-relaxed">
          {t('loyalty.sync_desc')}
        </p>
        <form onSubmit={handlePhone} className="w-full space-y-3">
          <input type="tel" placeholder={ar ? '٢١٦ ——  ——  ——' : '+216 — — — — —'} required
            className="input-field bg-white/5 border-white/10 text-white placeholder:text-white/20 focus:border-menu-red" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <button type="submit" className="btn-primary w-full flex items-center justify-center">
            {t('loyalty.sync_btn')}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="p-6 flex flex-col items-center min-h-[calc(100vh-64px)] bg-menu-dark">
      {/* Nav */}
      <div className="w-full flex items-center justify-between mb-8">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white active:scale-95">
          <ChevronLeft size={20} className="rtl:rotate-180" />
        </button>
        <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-xs">
          <span className="font-body text-[10px] text-white font-black uppercase tracking-widest">{user.phone}</span>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="text-serif-xl text-white">
          {ar ? (<>القهوة<br /><span className="text-menu-red italic">السادسة مجانية</span></>) : (<>FREE<br /><span className="text-menu-red italic">6TH CUP</span></>)}
        </h2>
        <div className="w-8 h-[1.5px] bg-menu-red rounded-full mx-auto my-3" />
        <p className="text-label text-white/50" style={{ fontSize: '9px' }}>{t('loyalty.loyalty_desc')}</p>
      </div>

      {/* Wallet card */}
      <div className="w-full mb-8">
        <WalletCard loyalty={loyalty} user={user} />
      </div>

      {/* Scan CTA */}
      <div className="w-full max-w-xs flex flex-col items-center gap-4">
        {scanning ? (
          <div className="flex flex-col items-center gap-4">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}>
              <RefreshCw size={36} className="text-white" strokeWidth={1.5} />
            </motion.div>
            <p className="text-label text-white/80 animate-pulse" style={{ fontSize: '10px' }}>{t('loyalty.scanning')}</p>
          </div>
        ) : (
          <motion.button onClick={simulateScan} className="w-full flex items-center justify-center font-body font-bold text-xs uppercase tracking-widest text-white/80 border border-white/20 bg-white/5 py-4 rounded-xl" whileTap={{ scale: 0.97 }}>
            {t('loyalty.simulate')}
          </motion.button>
        )}
        <p className="text-label text-white/30 text-center" style={{ fontSize: '8px' }}>
          {t('loyalty.each_scan')}
        </p>
      </div>
    </div>
  );
};
