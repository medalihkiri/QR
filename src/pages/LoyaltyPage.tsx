import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Coffee, Check, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User, LoyaltyCard } from '../lib/MockDB';
import { CyberButton } from '../components/CyberButton';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

export const LoyaltyPage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loyalty, setLoyalty] = useState<LoyaltyCard | null>(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const u = MockDB.getUser();
    setUser(u);
    if (u) {
      setLoyalty(MockDB.getLoyalty(u.id));
    }
  }, []);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length >= 8) {
      const newUser = MockDB.setUser(phoneInput);
      setUser(newUser);
      setLoyalty(MockDB.getLoyalty(newUser.id));
    }
  };

  const simulateScan = async () => {
    if (!user || isScanning) return;

    setIsScanning(true);
    await new Promise(r => setTimeout(r, 1500));

    const updated = MockDB.incrementLoyalty(user.id);
    setLoyalty({ ...updated });
    setIsScanning(false);

    if (updated.reward_claimed) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.8 },
        colors: ['#C8102E', '#1A1A1A']
      });
      // Reset after a delay
      setTimeout(() => {
        const reset = { ...updated, reward_claimed: false };
        setLoyalty(reset);
        localStorage.setItem(`loyalty_${user.id}`, JSON.stringify(reset));
      }, 5000);
    }
  };

  const PageHeader = () => (
    <div className="w-full flex justify-between items-center bg-charcoal text-inverse p-4 border-b-4 border-chili">
      <button 
        onClick={() => navigate(-1)} 
        className="press-scale w-10 h-10 flex items-center justify-center bg-stone/20 rounded-full"
      >
        <ChevronLeft size={20} />
      </button>
      {user && <div className="font-mono text-xs uppercase tracking-widest text-chili font-bold">{user.phone}</div>}
    </div>
  );

  if (!user || !loyalty) {
    return (
      <div className="w-full min-h-screen bg-dough bg-grain">
        <PageHeader />
        
        <div style={{ width: '100%', maxWidth: 384, margin: '48px auto 0', padding: 32 }}>
          <div className="w-16 h-16 bg-chili text-inverse rounded-full flex items-center justify-center mb-6 shadow-md shadow-chili/30 mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          
          <h2 className="font-display font-bold text-3xl mb-2 text-charcoal uppercase leading-none">Programme Fidélité</h2>
          <p className="font-mono text-stone text-[11px] text-center mb-8 uppercase tracking-widest leading-relaxed">
            Entrez votre numéro pour accéder<br/>à votre carte digitale.
          </p>
          
          <form onSubmit={handlePhoneSubmit} className="w-full max-w-xs space-y-4">
            <input
              type="tel"
              placeholder="+216 -- --- ---"
              required
              className="w-full bg-paper border-2 border-ghost p-4 font-mono text-center text-charcoal focus:outline-none focus:border-chili focus:ring-1 focus:ring-chili transition-colors rounded-none placeholder:text-stone/50"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <CyberButton variant="primary">Synchroniser</CyberButton>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-dough bg-grain">
      <PageHeader />

      <div style={{ width: '100%', maxWidth: 384, margin: '32px auto 0', padding: 32 }}>
        
        <div className="text-center mb-10 w-full border-b-2 border-ghost pb-6">
          <p className="font-mono text-chili text-[10px] font-bold uppercase tracking-widest mb-2">5 Achats = Cadeau</p>
          <h2 className="font-display font-bold text-5xl leading-none text-charcoal uppercase mb-2">Menu<br/>Offert</h2>
        </div>

        <div className="w-full bg-paper border-2 border-ghost p-6 relative overflow-hidden mb-12 shadow-sm">
          {/* Decorative Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-dough-dark opacity-50 rotate-45 translate-x-16 -translate-y-16" />
          
          <div className="grid grid-cols-3 gap-y-8 gap-x-4 relative z-10">
            {[...Array(6)].map((_, i) => {
              const isGift = i === 5;
              const isEarned = i < loyalty.points;
              
              return (
                <div key={i} className="flex flex-col items-center">
                  <motion.div
                    initial={false}
                    animate={{
                      backgroundColor: isEarned ? 'var(--color-chili)' : 'var(--color-dough)',
                      borderColor: isEarned ? 'var(--color-chili-dark)' : 'var(--color-ghost)',
                      scale: isEarned ? [1, 1.1, 1] : 1
                    }}
                    className={cn(
                      "w-14 h-14 border-2 rounded-full flex items-center justify-center transition-colors duration-300",
                      isGift && !isEarned && "border-dashed bg-paper"
                    )}
                  >
                    {isEarned ? (
                      <Check className="text-inverse" size={24} strokeWidth={3} />
                    ) : (
                      <Coffee className={cn("text-stone", isGift && "text-stone/40")} size={24} />
                    )}
                  </motion.div>
                  <span className="font-mono text-[9px] uppercase tracking-widest mt-3 text-stone font-bold">
                    {isGift ? 'Cadeau' : `Visite ${i + 1}`}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Reward Modal Overlay */}
          <AnimatePresence>
            {loyalty.reward_claimed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-chili flex flex-col items-center justify-center text-inverse z-20"
              >
                <div className="w-16 h-16 bg-inverse rounded-full flex items-center justify-center text-chili mb-4 shadow-lg">
                  <Check size={32} strokeWidth={3} />
                </div>
                <h3 className="font-display font-bold text-3xl mb-1 leading-none uppercase">Gain Débloqué</h3>
                <p className="font-mono text-[10px] uppercase tracking-widest opacity-80 mt-2">Montrez ceci à la caisse</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full mt-10">
          {isScanning ? (
            <div className="flex flex-col items-center gap-4 bg-paper p-6 border-2 border-ghost">
               <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="text-chili"
               >
                  <RefreshCw size={28} />
               </motion.div>
               <p className="font-mono text-[11px] text-charcoal font-bold uppercase tracking-widest animate-pulse">Scan en cours...</p>
            </div>
          ) : (
            <CyberButton onClick={simulateScan} variant="primary">
              Simuler un Scan
            </CyberButton>
          )}
          <p className="font-mono text-stone text-[9px] uppercase tracking-widest text-center mt-6">
            1 scan valide par jour maximum
          </p>
        </div>
      </div>
    </div>
  );
};
