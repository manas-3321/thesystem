export interface BgmTrack {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

export const BGM_PLAYLIST: BgmTrack[] = [
  {
    id: 'bgm-1',
    title: 'Shadow Monarch Theme',
    subtitle: 'Solo Leveling Ambience',
    src: '/audio/bgm.mp3',
  },
  {
    id: 'bgm-2',
    title: 'Royalty',
    subtitle: 'Unbreakable Will',
    src: '/audio/bgm-2.mp3',
  },
  {
    id: 'bgm-3',
    title: 'Born For This',
    subtitle: 'Hunter Awakening',
    src: '/audio/bgm-3.mp3',
  },
  {
    id: 'bgm-4',
    title: 'On My Own',
    subtitle: 'Relentless Focus',
    src: '/audio/bgm-4.mp3',
  },
  {
    id: 'bgm-5',
    title: 'Claim My Throne',
    subtitle: 'Rise From The Dust',
    src: '/audio/bgm-5.mp3',
  },
];
