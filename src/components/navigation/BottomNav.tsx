import React from 'react';
import type { TabType } from '../../types/system';
import { useSystemStore } from '../../store/useSystemStore';
import { useHaptics } from '../../hooks/useHaptics';
import { User, ScrollText, GitFork, ShoppingBag, Award } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, penaltyQuest, dailyQuests } = useSystemStore();
  const haptics = useHaptics();

  const incompleteCount = dailyQuests.filter((q) => !q.completed).length;

  const navItems: { id: TabType; label: string; icon: React.ReactNode; badge?: boolean; badgeColor?: string }[] = [
    { id: 'status', label: 'Status', icon: <User size={19} /> },
    {
      id: 'quests',
      label: 'Quests',
      icon: <ScrollText size={19} />,
      badge: penaltyQuest !== null || incompleteCount > 0,
      badgeColor: penaltyQuest ? 'bg-rose-500' : 'bg-violet-400',
    },
    { id: 'skills', label: 'Skills', icon: <GitFork size={19} /> },
    { id: 'shop', label: 'Shop', icon: <ShoppingBag size={19} /> },
    { id: 'profile', label: 'Vault', icon: <Award size={19} /> },
  ];

  const handleTabClick = (id: TabType) => {
    haptics.light();
    setActiveTab(id);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#090514]/85 backdrop-blur-2xl border-t border-white/[0.08] pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-8px_32px_rgba(0,0,0,0.5)]">
      <div className="max-w-md mx-auto grid grid-cols-5 h-16 px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 transition-all duration-200 select-none min-h-[44px] ${
                isActive
                  ? 'text-violet-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 font-normal'
              }`}
            >
              {/* Active Pill Highlight */}
              {isActive && (
                <div className="absolute top-1.5 w-8 h-1 rounded-full bg-gradient-to-r from-violet-500 to-purple-400 shadow-[0_0_10px_rgba(167,139,250,0.7)]" />
              )}

              <div className={`relative transition-transform duration-200 ${isActive ? 'scale-110 text-violet-400' : ''}`}>
                {item.icon}
                {item.badge && !isActive && (
                  <span
                    className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${item.badgeColor || 'bg-violet-400'} animate-pulse`}
                  />
                )}
              </div>

              <span className="text-[11px] tracking-tight">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
