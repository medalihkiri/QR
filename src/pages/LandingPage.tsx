import { useNavigate } from 'react-router-dom';
import { CyberButton } from '../components/CyberButton';
import { ShoppingBag, Gift, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[70vh] text-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <div className="w-24 h-24 bg-void border-2 border-crimson rounded-none flex items-center justify-center mx-auto mb-6 rotate-45">
          <div className="-rotate-45 font-editorial font-bold text-3xl">N</div>
        </div>
        <h1 className="text-display-xl mb-4 leading-none">NOCTA<br/><span className="text-crimson">EXPERIENCE</span></h1>
        <p className="text-muted uppercase tracking-[0.2em] text-xs">Premium QR Concierge</p>
      </motion.div>

      <div className="w-full space-y-4 max-w-xs transition-all duration-500">
        <CyberButton 
          icon={<ShoppingBag size={18} />}
          onClick={() => navigate('/menu')}
        >
          Explore Menu
        </CyberButton>
        <CyberButton 
          icon={<Gift size={18} />}
          variant="secondary"
          onClick={() => navigate('/spin')}
        >
          Spin to Win
        </CyberButton>
        <CyberButton 
          icon={<CreditCard size={18} />}
          variant="secondary"
          onClick={() => navigate('/loyalty')}
        >
          Loyalty Card
        </CyberButton>
      </div>
    </div>
  );
};
