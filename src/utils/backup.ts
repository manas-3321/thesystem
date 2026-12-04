import { useSystemStore } from '../store/useSystemStore';
import { getTodayDateString } from './date';

export interface SystemBackupPayload {
  version: string;
  exportedAt: string;
  system: {
    player: ReturnType<typeof useSystemStore.getState>['player'];
    dailyQuests: ReturnType<typeof useSystemStore.getState>['dailyQuests'];
    penaltyQuest: ReturnType<typeof useSystemStore.getState>['penaltyQuest'];
    penaltyLevel: number;
    lastResetDate: string;
    statProgress: ReturnType<typeof useSystemStore.getState>['statProgress'];
    shopItems: ReturnType<typeof useSystemStore.getState>['shopItems'];
    purchaseHistory: ReturnType<typeof useSystemStore.getState>['purchaseHistory'];
    titles: ReturnType<typeof useSystemStore.getState>['titles'];
    achievements: ReturnType<typeof useSystemStore.getState>['achievements'];
    skillNodes: ReturnType<typeof useSystemStore.getState>['skillNodes'];
    runes: ReturnType<typeof useSystemStore.getState>['runes'];
    emergencyQuests: ReturnType<typeof useSystemStore.getState>['emergencyQuests'];
    settings: {
      isMuted: boolean;
      bgmPlaying: boolean;
      bgmVolume: number;
    };
  };
}

export function exportSystemData(): void {
  const state = useSystemStore.getState();

  const backupData: SystemBackupPayload = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    system: {
      player: state.player,
      dailyQuests: state.dailyQuests,
      penaltyQuest: state.penaltyQuest,
      penaltyLevel: state.penaltyLevel,
      lastResetDate: state.lastResetDate,
      statProgress: state.statProgress,
      shopItems: state.shopItems,
      purchaseHistory: state.purchaseHistory,
      titles: state.titles,
      achievements: state.achievements,
      skillNodes: state.skillNodes,
      runes: state.runes,
      emergencyQuests: state.emergencyQuests,
      settings: {
        isMuted: state.isMuted,
        bgmPlaying: state.bgmPlaying,
        bgmVolume: state.bgmVolume,
      },
    },
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(backupData, null, 2)
  )}`;

  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `the_system_backup_${getTodayDateString()}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function importSystemData(file: File): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        if (!text) {
          resolve({ success: false, message: 'File is empty' });
          return;
        }

        const parsed = JSON.parse(text);
        
        // Handle both wrapped { system: { ... } } and direct store dumps
        const dataToImport = parsed.system || parsed;

        if (!dataToImport.player || !Array.isArray(dataToImport.dailyQuests)) {
          resolve({ success: false, message: 'Invalid backup structure. Required player and quests data missing.' });
          return;
        }

        const storePayload = {
          ...dataToImport,
          isMuted: dataToImport.settings?.isMuted ?? dataToImport.isMuted,
          bgmPlaying: dataToImport.settings?.bgmPlaying ?? dataToImport.bgmPlaying,
          bgmVolume: dataToImport.settings?.bgmVolume ?? dataToImport.bgmVolume,
        };

        const success = useSystemStore.getState().importFullBackup(storePayload);

        if (success) {
          resolve({ success: true, message: `System restored for Hunter ${dataToImport.player.name || 'User'}!` });
        } else {
          resolve({ success: false, message: 'Failed to apply backup to system store.' });
        }
      } catch (err) {
        resolve({ success: false, message: `Corrupt JSON backup file: ${(err as Error).message}` });
      }
    };

    reader.onerror = () => {
      resolve({ success: false, message: 'Failed to read backup file.' });
    };

    reader.readAsText(file);
  });
}
