import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Coffee, Check, Phone, RefreshCw } from 'lucide-react';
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
        colors: ['#FF0033', '#111111']
      });
      // Reset after a delay
      setTimeout(() => {
        const reset = { ...updated, reward_claimed: false };
        setLoyalty(reset);
        localStorage.setItem(`loyalty_${user.id}`, JSON.stringify(reset));
      }, 5000);
    }
  };

  if (!user || !loyalty) {
    return (
      <div className="p-8 flex flex-col h-full bg-void">
        <button onClick={() => navigate(-1)} className="mb-8 w-10 h-10 flex items-center justify-center bg-charcoal border border-ash rounded-full">
          <ChevronLeft size={20} />
        </button>
        <div className="flex-grow flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-crimson-dim text-crimson rounded-full flex items-center justify-center mb-6">
            <Phone size={24} />
          </div>
          <h2 className="text-2xl mb-2 uppercase">Loyalty Sync</h2>
          <p className="text-muted text-sm text-center mb-8">Enter your phone to access your digital loyalty card.</p>
          <form onSubmit={handlePhoneSubmit} className="w-full space-y-4">
            <input
              type="tel"
              placeholder="+216 -- --- ---"
              required
              className="w-full bg-charcoal border border-ash p-4 font-technical text-center focus:outline-none focus:border-crimson transition-colors"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <CyberButton>Sync Card</CyberButton>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 flex flex-col items-center min-h-[80vh] bg-void">
      <div className="w-full flex justify-between items-center mb-12">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-ash transition-colors">
          <ChevronLeft size={20} />
        </button>
        <div className="text-data-sm text-crimson font-bold uppercase tracking-widest">{user.phone}</div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-display-xl leading-none mb-4">FREE<br/>6TH CUP</h2>
        <p className="text-muted text-data-sm">Buy 5, get the 6th on us.</p>
      </div>

      <div className="w-full max-w-[320px] bg-charcoal border border-ash p-8 relative overflow-hidden mb-12">
        {/* Card Background Pattern */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-void/50 rotate-45 translate-x-12 -translate-y-12" />
        
        <div className="grid grid-cols-3 gap-6 relative z-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: i < loyalty.points ? '#FF0033' : '#F2F2F2',
                  borderColor: i < loyalty.points ? '#FF0033' : '#E0E0E0',
                  scale: i < loyalty.points ? [1, 1.2, 1] : 1
                }}
                className={cn(
                  "w-16 h-16 border rounded-none flex items-center justify-center transition-all duration-500",
                  i === 5 && "border-dashed border-2 bg-charcoal shadow-inner"
                )}
              >
                {i < loyalty.points ? (
                  <Check className="text-charcoal" size={24} />
                ) : (
                  <Coffee className={cn("text-ash", i === 5 && "text-ash/30")} size={24} />
                )}
              </motion.div>
              <span className="text-micro-xs mt-2 text-muted">{i + 1}</span>
            </div>
          ))}
        </div>

        {loyalty.reward_claimed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 bg-crimson flex flex-col items-center justify-center text-charcoal z-20"
          >
            <Trophy size={48} className="mb-4" />
            <h3 className="text-2xl font-bold">REWARD UNLOCKED</h3>
            <p className="text-xs uppercase mt-2">Show this to the cashier</p>
          </motion.div>
        )}
      </div>

      <div className="w-full max-w-xs text-center">
        {isScanning ? (
          <div className="flex flex-col items-center gap-4">
             <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="text-crimson"
             >
                <RefreshCw size={32} />
             </motion.div>
             <p className="text-data-sm text-crimson animate-pulse">Scanning QR...</p>
          </div>
        ) : (
          <CyberButton onClick={simulateScan}>
            Simulate Scan
          </CyberButton>
        )}
        <p className="text-micro-xs mt-6 text-muted">Each scan increments one point</p>
      </div>
    </div>
  );
};

const Trophy = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 1 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
)
