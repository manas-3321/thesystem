import { useEffect, useRef } from 'react';
import type { TabType } from './types/system';
import { useSystemStore } from './store/useSystemStore';
import { SystemHeader } from './components/navigation/SystemHeader';
import { BottomNav } from './components/navigation/BottomNav';
import { StatusWindow } from './components/status/StatusWindow';
import { DailyQuestsView } from './components/quests/DailyQuestsView';
import { SkillsRootView } from './components/skills/SkillsRootView';
import { ShopView } from './components/shop/ShopView';
import { ProfileView } from './components/profile/ProfileView';
import { LevelUpModal } from './components/status/LevelUpModal';
import { BackgroundMusic } from './components/audio/BackgroundMusic';

const TAB_ORDER: TabType[] = ['status', 'quests', 'skills', 'shop', 'profile'];

export function App() {
  const { activeTab, levelUpModal, dismissLevelUp, checkMidnightReset, checkAutoUnlocks } = useSystemStore();

  const prevTabRef = useRef<TabType>(activeTab);
  const transitionDirectionRef = useRef<'right' | 'left' | 'initial'>('initial');

  if (prevTabRef.current !== activeTab) {
    const prevIdx = TAB_ORDER.indexOf(prevTabRef.current);
    const nextIdx = TAB_ORDER.indexOf(activeTab);
    transitionDirectionRef.current = nextIdx >= prevIdx ? 'right' : 'left';
  }

  useEffect(() => {
    prevTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    checkMidnightReset();
    checkAutoUnlocks();

    const interval = setInterval(() => {
      checkMidnightReset();
    }, 60000);

    return () => clearInterval(interval);
  }, [checkMidnightReset, checkAutoUnlocks]);

  const tabAnimationClass =
    transitionDirectionRef.current === 'left'
      ? 'animate-tab-slide-left'
      : transitionDirectionRef.current === 'right'
      ? 'animate-tab-slide-right'
      : 'animate-subtab-fade';

  return (
    <div className="relative min-h-screen bg-[#040B1A] text-slate-100 flex flex-col font-poppins selection:bg-sky-500 selection:text-white overflow-x-hidden">
      {/* Bright Blue Ambient Glow Spheres */}
      <div className="fixed top-[-16%] left-1/2 -translate-x-1/2 w-[600px] h-[360px] bg-sky-500/25 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed bottom-[-5%] right-[-5%] w-[440px] h-[360px] bg-blue-500/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed top-[38%] left-[-12%] w-[380px] h-[360px] bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <SystemHeader />

      {/* Looping Background Ambient Audio */}
      <BackgroundMusic />

      {/* Main Content Area with Smooth Directional Tab Transition */}
      <main className="flex-1 w-full max-w-lg mx-auto p-4 safe-pb">
        <div key={activeTab} className={`${tabAnimationClass} will-change-transform`}>
          {activeTab === 'status' && <StatusWindow />}
          {activeTab === 'quests' && <DailyQuestsView />}
          {activeTab === 'skills' && <SkillsRootView />}
          {activeTab === 'shop' && <ShopView />}
          {activeTab === 'profile' && <ProfileView />}
        </div>
      </main>

      {/* Level Up Animated Overlay */}
      {levelUpModal && (
        <LevelUpModal
          isOpen={levelUpModal.isOpen}
          oldLevel={levelUpModal.oldLevel}
          newLevel={levelUpModal.newLevel}
          pointsGranted={levelUpModal.pointsGranted}
          newRank={levelUpModal.newRank}
          rankChanged={levelUpModal.rankChanged}
          onConfirm={dismissLevelUp}
        />
      )}

      {/* Bottom Fixed Navigation Bar */}
      <BottomNav />
    </div>
  );
}

export default App;
