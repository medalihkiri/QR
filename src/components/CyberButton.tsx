import type { ReactNode } from 'react';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  /** 'secondary' maps to the ghost style for backward compatibility */
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary';
  /** Optional icon rendered before the label */
  icon?: ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * PrimaryButton — the single CTA button for the menu app.
 * Designed for touch: min-height 56px, bold Oswald label, active-press feedback.
 * No hover states — this is a pure touch interface.
 */
export const CyberButton = ({
  children,
  onClick,
  className = '',
  variant = 'primary',
  icon,
  disabled = false,
  fullWidth = true,
}: PrimaryButtonProps) => {
  const base =
    'inline-flex items-center justify-center gap-2 min-h-[56px] px-6 ' +
    'font-display font-bold uppercase tracking-widest text-base leading-none ' +
    'rounded-none border-2 transition-none select-none outline-none ' +
    'press-scale disabled:opacity-40 disabled:pointer-events-none ' +
    (fullWidth ? 'w-full ' : '');

  const variants: Record<string, string> = {
    primary:
      'bg-chili border-chili text-inverse active:bg-chili-dark active:border-chili-dark',
    outline:
      'bg-transparent border-chili text-chili active:bg-chili active:text-inverse',
    ghost:
      'bg-transparent border-ghost text-charcoal active:bg-dough',
    // 'secondary' is a legacy alias for ghost
    secondary:
      'bg-transparent border-ghost text-charcoal active:bg-dough',
  };

  return (
    <button
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      style={{ letterSpacing: '0.08em' }}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
