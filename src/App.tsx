import { useEffect } from 'react';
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

export function App() {
  const { activeTab, levelUpModal, dismissLevelUp, checkMidnightReset, checkAutoUnlocks } = useSystemStore();

  useEffect(() => {
    checkMidnightReset();
    checkAutoUnlocks();

    const interval = setInterval(() => {
      checkMidnightReset();
    }, 60000);

    return () => clearInterval(interval);
  }, [checkMidnightReset, checkAutoUnlocks]);

  return (
    <div className="relative min-h-screen bg-[#090514] text-slate-100 flex flex-col font-poppins selection:bg-violet-600 selection:text-white">
      {/* Soft Ambient Violet Spheres */}
      <div className="fixed top-[-15%] left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-violet-600/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[350px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed top-[40%] left-[-10%] w-[350px] h-[350px] bg-fuchsia-600/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <SystemHeader />

      {/* Looping Background Ambient Audio */}
      <BackgroundMusic />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-lg mx-auto p-4 safe-pb">
        {activeTab === 'status' && <StatusWindow />}
        
        {activeTab === 'quests' && <DailyQuestsView />}

        {activeTab === 'skills' && <SkillsRootView />}

        {activeTab === 'shop' && <ShopView />}

        {activeTab === 'profile' && <ProfileView />}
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
