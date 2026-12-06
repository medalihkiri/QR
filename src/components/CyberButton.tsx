import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface CyberButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  icon?: ReactNode;
  disabled?: boolean;
}

export const CyberButton = ({ children, onClick, className, variant = 'primary', icon, disabled }: CyberButtonProps) => {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={cn(
        "cyber-button group w-full disabled:opacity-50 disabled:cursor-not-allowed",
        variant === 'secondary' && "bg-ash/50 border-ash",
        className
      )}
    >
      <span className="flex items-center gap-3">
        {icon}
        {children}
      </span>
      <motion.span
        initial={{ x: -4, opacity: 0 }}
        whileHover={{ x: 0, opacity: 1 }}
        className="text-crimson"
      >
        →
      </motion.span>
    </motion.button>
  );
};
