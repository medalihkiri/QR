import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ChevronLeft, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User } from '../lib/MockDB';
import { CyberButton } from '../components/CyberButton';
import confetti from 'canvas-confetti';

const SEGMENTS = ["Café Gratuit", "Rien", "Rien", "Rien", "-10%", "Rien", "Rien", "Rien"];

export const SpinPage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const navigate = useNavigate();
  const controls = useAnimation();

  useEffect(() => {
    setUser(MockDB.getUser());
  }, []);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length >= 8) {
      const newUser = MockDB.setUser(phoneInput);
      setUser(newUser);
    }
  };

  const spinWheel = async () => {
    if (!user || isSpinning) return;

    const spins = MockDB.getSpins(user.id);
    const today = new Date().toDateString();
    const alreadySpun = spins.some(s => new Date(s.timestamp).toDateString() === today);

    if (alreadySpun) {
      alert("Vous avez déjà joué aujourd'hui ! Revenez demain.");
      return;
    }

    setIsSpinning(true);
    setResult(null);

    const randomDeg = 360 * 5 + Math.floor(Math.random() * 360);
    const stopSegmentIndex = Math.floor(((randomDeg % 360) / 360) * SEGMENTS.length);
    const winningSegment = SEGMENTS[SEGMENTS.length - 1 - stopSegmentIndex];

    await controls.start({
      rotate: randomDeg,
      transition: { duration: 4, ease: [0.15, 0, 0.15, 1] }
    });

    setIsSpinning(false);
    setResult(winningSegment);
    MockDB.addSpin(user.id, winningSegment);

    if (winningSegment !== "Retentez") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C8102E', '#1A1A1A', '#FFFFFF']
      });
    }
  };

  // Header part with back button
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

  if (!user) {
    return (
      <div className="w-full min-h-screen bg-dough bg-grain flex flex-col">
        <PageHeader />
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-chili text-inverse rounded-full flex items-center justify-center mb-10 shadow-xl shadow-chili/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
          </motion.div>
          
          <div className="max-w-xs w-full">
            <h2 className="font-display font-bold text-4xl mb-4 text-charcoal uppercase leading-none tracking-tight">Tentez<br/>Votre Chance</h2>
            <p className="font-mono text-stone text-[10px] mb-12 uppercase tracking-[0.2em] leading-relaxed opacity-70">
              Un cadeau par jour à gagner.<br/>Entrez votre numéro pour tenter.
            </p>
            
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div className="relative group">
                <input
                  type="tel"
                  placeholder="2X XXX XXX"
                  required
                  className="w-full bg-paper border-2 border-ghost p-5 font-mono text-center text-xl text-charcoal focus:outline-none focus:border-chili focus:ring-0 transition-all rounded-none placeholder:text-stone/30 shadow-inner"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
                <div className="absolute inset-0 border-b-4 border-chili scale-x-0 group-focus-within:scale-x-100 transition-transform origin-center" />
              </div>
              <CyberButton variant="primary" className="py-6">Lancer la roue</CyberButton>
            </form>
            
            <p className="mt-8 font-mono text-[9px] uppercase tracking-widest text-stone/50">
              * 1 participation par jour maximum
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-dough bg-grain">
      <PageHeader />

      <div style={{ width: '100%', maxWidth: 384, margin: '32px auto 0', padding: 32 }}>
        <div className="text-center mb-10 w-full border-b-2 border-ghost pb-6">
          <p className="font-mono text-chili text-[10px] font-bold uppercase tracking-widest mb-2">Tentez votre chance</p>
          <h2 className="font-display font-bold text-5xl leading-none text-charcoal uppercase">Roue<br/>Des Prix</h2>
        </div>

        <div className="relative w-[280px] h-[280px] mb-12 mx-auto">
          {/* Wheel Pointer */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[16px] border-l-transparent border-r-transparent border-t-chili drop-shadow-md" />
          
          <motion.div
            animate={controls}
            className="w-full h-full rounded-full border-8 border-charcoal overflow-hidden relative shadow-xl"
            style={{ 
              background: 'conic-gradient(var(--color-chili) 0deg 45deg, var(--color-dough-dark) 45deg 90deg, var(--color-paper) 90deg 135deg, var(--color-dough-dark) 135deg 180deg, var(--color-chili) 180deg 225deg, var(--color-dough-dark) 225deg 270deg, var(--color-paper) 270deg 315deg, var(--color-dough-dark) 315deg 360deg)' 
            }}
          >
            {SEGMENTS.map((seg, i) => {
              const isPrize = seg !== "Rien";
              return (
                <div
                  key={i}
                  className={`absolute top-1/2 left-1/2 font-display font-bold flex items-center ${isPrize ? 'text-inverse' : 'text-charcoal'}`}
                  style={{
                    width: '140px',
                    paddingLeft: '40px', // Prevents overlap with center peg
                    transformOrigin: '0% 50%',
                    transform: `translate(0, -50%) rotate(${i * 45 + 22.5 - 90}deg)`
                  }}
                >
                  <span className="text-[13px] uppercase tracking-wide whitespace-nowrap drop-shadow-sm select-none" style={{ letterSpacing: '0.04em' }}>{seg}</span>
                </div>
                );
              })}
            {/* Center peg */}
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-12 h-12 bg-chili rounded-full border-4 border-charcoal z-20 shadow-inner flex items-center justify-center">
                 <div className="w-3 h-3 bg-paper rounded-full" />
               </div>
            </div>
          </motion.div>
        </div>

        <div className="w-full mt-10">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center bg-paper p-6 border-2 border-ghost shadow-sm"
            >
              <div className="flex items-center justify-center gap-2 mb-2 text-chili">
                <Trophy size={18} strokeWidth={2.5} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                  {result === "Retentez" ? "Pas de chance !" : "Félicitations !"}
                </span>
              </div>
              <h3 className="font-display font-bold text-3xl mb-6 text-charcoal uppercase leading-none">{result}</h3>
              <CyberButton onClick={() => setResult(null)} variant="outline">Continuer</CyberButton>
            </motion.div>
          ) : (
             <CyberButton onClick={spinWheel} disabled={isSpinning}>
               {isSpinning ? "Tourne..." : "Tourner la roue"}
             </CyberButton>
          )}
        </div>
      </div>
    </div>
  );
};
