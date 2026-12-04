# THE SYSTEM — Solo Leveling

A Solo Leveling–inspired personal life-leveling RPG Progressive Web App (PWA) that turns real-world habits, workouts, focus sessions, and goals into quests, XP, stats, skills, and rewards.

## Features

- **Status Window**
  - Track **Level**, **Rank** (`E` → `D` → `C` → `B` → `A` → `S`), **HP**, **MP**, **XP**, and **Gold**.
  - Allocate level-up stat points across **STR** (Strength), **VIT** (Vitality), **AGI** (Agility), **INT** (Intelligence), and **PER** (Perception) with an interactive **Radar Chart**.
  - Animated level-up and rank-promotion modal.

- **Daily Quests & Penalty Zone**
  - Manage daily quests with incremental progress tracking and a live midnight reset countdown.
  - **System-assigned rewards**: XP and Gold rewards for daily, emergency, and boss quests are automatically balanced by the System based on target effort.
  - **Midnight Reset & Penalty Zone**: Incomplete daily quests trigger an escalating Penalty Quest survival trial with HP/Gold penalties until completed.

- **Skill & Rune Matrix**
  - **Skill Trees**: Log real-world practice hours on skill nodes and add custom skills.
  - **Runes**: Unlock passive rune bonuses as you progress.
  - **Trials & Bosses**: Take on high-stakes emergency quests and boss raids.

- **System Reward Vault (Shop)**
  - Spend earned Gold on real-life guilt-free rewards, create custom rewards, and review your purchase history.

- **Hunter Profile & System Settings**
  - Equip unlocked **Titles** and claim **Achievements**.
  - **Multi-Track Background Music & SFX**: Built-in looping ambient playlist (`Shadow Monarch Theme`, `Royalty`, `Born For This`, `On My Own`, `Claim My Throne`) with play/pause, track switching, volume slider, and mute controls.
  - **Data Backup & Restore**: Export/import full System state as JSON, enable browser notifications, or reset progress to defaults.
  - **PWA Ready**: Installable standalone app with service worker support (`public/sw.js` & `public/manifest.json`).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** Zustand (with persistent local storage)
- **Icons:** Lucide React
- **Linting:** Oxlint

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check with `tsc -b` and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the codebase |

## Project Structure

```text
├── public/
│   ├── audio/          # Looping BGM tracks (bgm.mp3, bgm-2.mp3 .. bgm-5.mp3)
│   ├── icons/          # PWA app icons
│   ├── manifest.json   # PWA manifest
│   └── sw.js           # Service worker
├── src/
│   ├── components/
│   │   ├── audio/      # Background music player
│   │   ├── common/     # Shared HUD cards, buttons, vital bars
│   │   ├── navigation/ # SystemHeader & BottomNav
│   │   ├── profile/    # Titles, achievements, stats, settings & backup
│   │   ├── quests/     # Daily quests, countdown banner & penalty quests
│   │   ├── shop/       # System Reward Vault & custom rewards
│   │   ├── skills/     # Skill trees, runes & emergency/boss quests
│   │   └── status/     # Status window, radar chart, stat grid & level-up modal
│   ├── config/         # Game rules, initial data & BGM playlist
│   ├── hooks/          # Countdown & haptic feedback hooks
│   ├── store/          # Zustand store (useSystemStore)
│   ├── types/          # TypeScript interfaces
│   └── utils/          # Audio engine, backup/restore, date & notifications
└── index.html
```
