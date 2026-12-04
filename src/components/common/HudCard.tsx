import React from 'react';

interface HudCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'blue' | 'violet' | 'rose' | 'amber' | 'default';
  headerTag?: string;
}

export const HudCard: React.FC<HudCardProps> = ({
  children,
  className = '',
  variant = 'blue',
  headerTag,
}) => {
  const normalizedVariant = variant === 'violet' ? 'blue' : variant;

  const variantStyles = {
    blue: 'bg-[#091838]/60 border-sky-400/20 hover:border-sky-400/45 shadow-[0_8px_32px_0_rgba(14,165,233,0.16)]',
    rose: 'bg-[#220D1A]/60 border-rose-500/30 shadow-[0_8px_32px_0_rgba(244,63,94,0.15)]',
    amber: 'bg-[#1F170B]/60 border-amber-500/30 shadow-[0_8px_32px_0_rgba(251,191,36,0.15)]',
    default: 'bg-[#07122B]/55 border-white/[0.08]',
  }[normalizedVariant];

  return (
    <div
      className={`relative backdrop-blur-xl border rounded-2xl transition-all duration-300 ${variantStyles} ${className}`}
    >
      {headerTag && (
        <div className="absolute -top-2.5 left-4 px-2.5 py-0.5 bg-[#0B204A] border border-sky-400/40 text-[10px] font-poppins font-medium tracking-wider text-sky-300 uppercase rounded-full shadow-sm">
          {headerTag}
        </div>
      )}

      {children}
    </div>
  );
};
