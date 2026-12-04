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
      badgeColor: penaltyQuest ? 'bg-rose-500' : 'bg-sky-400',
    },
    { id: 'skills', label: 'Skills', icon: <GitFork size={19} /> },
    { id: 'shop', label: 'Shop', icon: <ShoppingBag size={19} /> },
    { id: 'profile', label: 'Vault', icon: <Award size={19} /> },
  ];

  const activeIndex = Math.max(0, navItems.findIndex((item) => item.id === activeTab));

  const handleTabClick = (id: TabType) => {
    haptics.light();
    setActiveTab(id);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#040B1A]/85 backdrop-blur-2xl border-t border-sky-400/15 pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-8px_32px_rgba(0,10,30,0.65)]">
      <div className="relative max-w-md mx-auto grid grid-cols-5 h-16 px-2">
        {/* Smoothly Sliding Bright Blue Active Indicator */}
        <div
          className="absolute top-1 left-2 right-2 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="w-1/5 flex justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <div className="w-9 h-1 rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 shadow-[0_0_14px_rgba(56,189,248,0.85)]" />
          </div>
        </div>

        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 transition-all duration-300 ease-out select-none min-h-[44px] active:scale-95 ${
                isActive
                  ? 'text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 font-normal'
              }`}
            >
              {/* Soft Radial Active Glow Behind Icon */}
              {isActive && (
                <div className="absolute w-10 h-8 rounded-full bg-sky-500/15 blur-md pointer-events-none transition-opacity duration-300" />
              )}

              <div
                className={`relative transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? '-translate-y-0.5 scale-110 text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.65)]'
                    : ''
                }`}
              >
                {item.icon}
                {item.badge && !isActive && (
                  <span
                    className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${item.badgeColor || 'bg-sky-400'} animate-pulse`}
                  />
                )}
              </div>

              <span className="text-[11px] tracking-tight transition-colors duration-200">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
