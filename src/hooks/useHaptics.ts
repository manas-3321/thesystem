// ==========================================
// HAPTIC FEEDBACK HOOK
// ==========================================

export const useHaptics = () => {
  const trigger = (pattern: number | number[] = 15) => {
    if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Fallback gracefully if vibration is disabled or not permitted
      }
    }
  };

  return {
    light: () => trigger(10),
    medium: () => trigger(25),
    heavy: () => trigger([30, 20, 50]),
    levelUp: () => trigger([40, 30, 40, 30, 80]),
    error: () => trigger([80, 40, 80]),
  };
};
