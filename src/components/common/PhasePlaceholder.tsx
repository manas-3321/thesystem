import React from 'react';
import { HudCard } from './HudCard';
import { Lock, Sparkles } from 'lucide-react';

interface PhasePlaceholderProps {
  title: string;
  phaseNumber: number;
  description: string;
  incomingFeatures: string[];
}

export const PhasePlaceholder: React.FC<PhasePlaceholderProps> = ({
  title,
  phaseNumber,
  description,
  incomingFeatures,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-lg mx-auto min-h-[60vh]">
      <HudCard variant="violet" className="p-6 text-center w-full">
        <div className="w-12 h-12 mx-auto mb-3.5 rounded-full bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
          <Lock size={22} />
        </div>

        <span className="text-[10px] uppercase tracking-wider text-violet-400 font-medium">
          Phase {phaseNumber} Module
        </span>
        <h2 className="font-bold text-lg text-white tracking-tight mt-1 mb-2">
          {title}
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed mb-5">
          {description}
        </p>

        <div className="text-left bg-black/40 border border-white/[0.06] p-3.5 rounded-xl mb-4">
          <div className="flex items-center gap-1.5 text-xs text-violet-300 font-medium mb-2">
            <Sparkles size={13} />
            <span>Incoming Capabilities:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {incomingFeatures.map((feat, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </HudCard>
    </div>
  );
};
