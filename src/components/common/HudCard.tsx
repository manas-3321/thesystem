import React from 'react';

interface HudCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'violet' | 'rose' | 'amber' | 'default';
  headerTag?: string;
}

export const HudCard: React.FC<HudCardProps> = ({
  children,
  className = '',
  variant = 'violet',
  headerTag,
}) => {
  const variantStyles = {
    violet: 'bg-[#140D26]/60 border-white/[0.08] hover:border-violet-500/30 shadow-[0_8px_32px_0_rgba(10,5,20,0.37)]',
    rose: 'bg-[#220D1A]/60 border-rose-500/30 shadow-[0_8px_32px_0_rgba(244,63,94,0.15)]',
    amber: 'bg-[#1F170B]/60 border-amber-500/30 shadow-[0_8px_32px_0_rgba(251,191,36,0.15)]',
    default: 'bg-[#100A1F]/50 border-white/[0.06]',
  }[variant];

  return (
    <div
      className={`relative backdrop-blur-xl border rounded-2xl transition-all duration-300 ${variantStyles} ${className}`}
    >
      {headerTag && (
        <div className="absolute -top-2.5 left-4 px-2.5 py-0.5 bg-[#170E2C] border border-violet-400/30 text-[10px] font-poppins font-medium tracking-wider text-violet-300 uppercase rounded-full shadow-sm">
          {headerTag}
        </div>
      )}

      {children}
    </div>
  );
};
