import React, { useState } from 'react';
import { useSystemStore } from '../../store/useSystemStore';
import { HudCard } from '../common/HudCard';
import { GlowButton } from '../common/GlowButton';
import { AddRewardModal } from './AddRewardModal';
import { Plus, Clock, Trash2, CheckCircle, ShoppingBag } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

export const ShopView: React.FC = () => {
  const { player, shopItems, purchaseHistory, purchaseReward, addCustomReward, deleteReward } = useSystemStore();
  const haptics = useHaptics();

  const [activeTab, setActiveTab] = useState<'vault' | 'history'>('vault');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handlePurchase = (itemId: string) => {
    haptics.heavy();
    purchaseReward(itemId);
  };

  return (
    <div className="flex flex-col gap-3.5 pb-20 w-full max-w-lg mx-auto">
      {/* Top Header & Gold Counter */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="font-semibold text-lg text-white tracking-tight">
            System Reward Vault
          </h1>
          <p className="text-[11px] text-slate-400">
            Convert real discipline into guilt-free treats
          </p>
        </div>

        {/* Gold Balance Indicator */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-sm font-semibold shadow-[0_0_15px_rgba(251,191,36,0.2)]">
          <span>🪙</span>
          <span>{player.gold} Gold</span>
        </div>
      </div>

      {/* Segmented Control & Add Button */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08]">
          <button
            onClick={() => setActiveTab('vault')}
            className={`px-3 py-1 text-xs rounded-lg transition-all duration-200 ${
              activeTab === 'vault'
                ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Reward Vault
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1 text-xs rounded-lg transition-all duration-200 ${
              activeTab === 'history'
                ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            History ({purchaseHistory.length})
          </button>
        </div>

        {activeTab === 'vault' && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1 px-3 py-1 bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-200 text-xs rounded-full transition-colors"
          >
            <Plus size={13} />
            <span>New Reward</span>
          </button>
        )}
      </div>

      <div key={activeTab} className="animate-subtab-fade">
        {/* Rewards Grid View */}
        {activeTab === 'vault' && (
          <div className="grid grid-cols-1 gap-2.5">
            {shopItems.map((item) => {
              const canAfford = player.gold >= item.cost;
              const diff = item.cost - player.gold;

              return (
                <HudCard
                  key={item.id}
                  variant="blue"
                  className="p-3.5 flex items-center justify-between gap-3 transition-all"
                >
                  {/* Reward Info */}
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-11 h-11 shrink-0 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                      {item.icon}
                    </div>

                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-sm text-slate-100 truncate">
                          {item.title}
                        </h3>
                        {item.purchasedCount > 0 && (
                          <span className="text-[10px] text-slate-400 shrink-0 font-mono">
                            ({item.purchasedCount}x redeemed)
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        {item.description}
                      </p>

                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="font-mono text-xs font-semibold text-amber-300 flex items-center gap-1">
                          <span>🪙</span> {item.cost} Gold
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Purchase Action & Delete */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      disabled={!canAfford}
                      onClick={() => handlePurchase(item.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all min-h-[40px] flex items-center gap-1.5 select-none ${
                        canAfford
                          ? 'bg-amber-500/20 border border-amber-500/40 text-amber-200 hover:bg-amber-500/30 active:scale-95 shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                          : 'bg-white/[0.03] border border-white/[0.06] text-slate-500 cursor-not-allowed opacity-50'
                      }`}
                    >
                      <span>{canAfford ? 'Redeem' : `Need -${diff} G`}</span>
                    </button>

                    <button
                      onClick={() => deleteReward(item.id)}
                      title="Delete custom reward"
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </HudCard>
              );
            })}

            {shopItems.length === 0 && (
              <HudCard variant="default" className="p-8 text-center">
                <ShoppingBag size={28} className="mx-auto text-slate-500 mb-2" />
                <p className="text-slate-400 text-sm">No custom rewards in the vault.</p>
                <GlowButton variant="blue" size="sm" onClick={() => setIsAddModalOpen(true)} className="mt-3">
                  Create First Reward
                </GlowButton>
              </HudCard>
            )}
          </div>
        )}

        {/* Purchase History Ledger View */}
        {activeTab === 'history' && (
          <div className="space-y-2">
            {purchaseHistory.length === 0 ? (
              <HudCard variant="default" className="p-8 text-center">
                <Clock size={28} className="mx-auto text-slate-500 mb-2" />
                <p className="text-slate-400 text-sm">No purchases recorded yet.</p>
                <p className="text-xs text-slate-500 mt-1">Complete quests to earn gold and treat yourself!</p>
              </HudCard>
            ) : (
              purchaseHistory.map((item) => (
                <HudCard key={item.id} variant="default" className="p-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle size={15} className="text-emerald-400" />
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-200">{item.itemTitle}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(item.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-amber-300 font-medium">
                    -{item.cost} 🪙
                  </span>
                </HudCard>
              ))
            )}
          </div>
        )}
      </div>

      {/* Add Custom Reward Modal */}
      <AddRewardModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addCustomReward}
      />
    </div>
  );
};
