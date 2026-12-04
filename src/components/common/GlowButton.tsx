import React from 'react';
import { soundEngine } from '../../utils/audio';
import { useHaptics } from '../../hooks/useHaptics';

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'violet' | 'rose' | 'amber' | 'ghost' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  soundType?: 'click' | 'stat';
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  variant = 'violet',
  size = 'md',
  fullWidth = false,
  soundType = 'click',
  disabled,
  onClick,
  className = '',
  ...props
}) => {
  const haptics = useHaptics();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (soundType === 'stat') {
      soundEngine.playStatPoint();
    } else {
      soundEngine.playClick();
    }
    haptics.light();
    onClick?.(e);
  };

  const variantStyles = {
    violet: 'bg-violet-600/30 text-violet-200 border-violet-500/40 hover:bg-violet-600/40 hover:border-violet-400 active:bg-violet-600/50 shadow-[0_0_20px_rgba(139,92,246,0.25)]',
    rose: 'bg-rose-500/20 text-rose-200 border-rose-500/40 hover:bg-rose-500/30 hover:border-rose-400 active:bg-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.25)]',
    amber: 'bg-amber-500/20 text-amber-200 border-amber-500/40 hover:bg-amber-500/30 hover:border-amber-400 active:bg-amber-500/40 shadow-[0_0_20px_rgba(251,191,36,0.2)]',
    cyan: 'bg-violet-600/30 text-violet-200 border-violet-500/40 hover:bg-violet-600/40',
    ghost: 'bg-white/[0.04] text-slate-300 border-white/[0.08] hover:bg-white/[0.08] hover:text-white',
  }[variant];

  const sizeStyles = {
    sm: 'text-xs py-2 px-3.5 min-h-[38px] rounded-lg',
    md: 'text-sm py-2.5 px-4 min-h-[44px] rounded-xl',
    lg: 'text-sm py-3 px-6 min-h-[48px] rounded-xl font-medium',
  }[size];

  return (
    <button
      disabled={disabled}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center font-poppins font-medium transition-all duration-200 active:scale-[0.98] select-none border backdrop-blur-md ${variantStyles} ${sizeStyles} ${
        fullWidth ? 'w-full' : ''
      } ${disabled ? 'opacity-35 cursor-not-allowed pointer-events-none' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
