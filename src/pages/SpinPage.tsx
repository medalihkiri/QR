import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ChevronLeft, Phone, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MockDB } from '../lib/MockDB';
import type { User } from '../lib/MockDB';
import { CyberButton } from '../components/CyberButton';
import confetti from 'canvas-confetti';

const SEGMENTS = ["Free Coffee", "5% Discount", "Try Again", "Bonus Snack", "Free Dessert"];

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

    // Check if already spun today (mock logic)
    const spins = MockDB.getSpins(user.id);
    const today = new Date().toDateString();
    const alreadySpun = spins.some(s => new Date(s.timestamp).toDateString() === today);

    if (alreadySpun) {
      alert("You've already spun today! Come back tomorrow.");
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

    if (winningSegment !== "Try Again") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF0033', '#111111', '#FFFFFF']
      });
    }
  };

  if (!user) {
    return (
      <div className="p-8 flex flex-col h-full bg-void">
        <button onClick={() => navigate(-1)} className="mb-8 w-10 h-10 flex items-center justify-center bg-charcoal border border-ash rounded-full">
          <ChevronLeft size={20} />
        </button>
        <div className="flex-grow flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-crimson-dim text-crimson rounded-full flex items-center justify-center mb-6">
            <Phone size={24} />
          </div>
          <h2 className="text-2xl mb-2">Member Access</h2>
          <p className="text-muted text-sm text-center mb-8">Enter your phone number to spin and win exclusive rewards.</p>
          <form onSubmit={handlePhoneSubmit} className="w-full space-y-4">
            <input
              type="tel"
              placeholder="+216 -- --- ---"
              required
              className="w-full bg-charcoal border border-ash p-4 font-technical text-center focus:outline-none focus:border-crimson transition-colors"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
            <CyberButton>Access Wheel</CyberButton>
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
        <div className="text-data-sm text-crimson font-bold">{user.phone}</div>
      </div>

      <h2 className="text-display-xl leading-none text-center mb-12">SPIN<br/>& WIN</h2>

      <div className="relative w-72 h-72 mb-12">
        {/* Wheel Pointer */}
        <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-10 w-4 h-8 bg-crimson clip-path-triangle" />
        
        <motion.div
          animate={controls}
          className="w-full h-full rounded-full border-4 border-ghost overflow-hidden relative"
          style={{ 
            background: 'conic-gradient(#FFFFFF 0deg 72deg, #F2F2F2 72deg 144deg, #FFFFFF 144deg 216deg, #F2F2F2 216deg 288deg, #FFFFFF 288deg 360deg)' 
          }}
        >
          {SEGMENTS.map((seg, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full text-center flex items-center justify-center"
              style={{ transform: `translate(-50%, -50%) rotate(${i * 72 + 36}deg)` }}
            >
              <span className="mb-24 text-[10px] uppercase font-bold tracking-tighter whitespace-nowrap">{seg}</span>
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 bg-ghost rounded-full border-4 border-void z-20" />
          </div>
        </motion.div>
      </div>

      {result ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2 text-crimson">
            <Trophy size={20} />
            <span className="font-bold uppercase tracking-widest">{result === "Try Again" ? "Unlucky!" : "Winner!"}</span>
          </div>
          <h3 className="text-2xl mb-6 uppercase">{result}</h3>
          <CyberButton onClick={() => setResult(null)} variant="secondary">Done</CyberButton>
        </motion.div>
      ) : (
        <CyberButton onClick={spinWheel} disabled={isSpinning}>
          {isSpinning ? "Spinning..." : "Push to Spin"}
        </CyberButton>
      )}
    </div>
  );
};
