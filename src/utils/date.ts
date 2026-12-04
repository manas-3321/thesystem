// ==========================================
// DATE & MIDNIGHT CALCULATIONS
// ==========================================

export const getTodayDateString = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getYesterdayDateString = (): string => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return getTodayDateString(d);
};

export const getNextMidnight = (now: Date = new Date()): Date => {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0); // Next 00:00:00 local time
  return midnight;
};

export const getTimeUntilMidnight = (now: Date = new Date()): {
  totalMs: number;
  hours: number;
  minutes: number;
  seconds: number;
  formatted: string;
  isUnderThreeHours: boolean;
} => {
  const midnight = getNextMidnight(now);
  const totalMs = Math.max(0, midnight.getTime() - now.getTime());

  const totalSeconds = Math.floor(totalMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  const formatted = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  return {
    totalMs,
    hours,
    minutes,
    seconds,
    formatted,
    isUnderThreeHours: totalSeconds < 3 * 3600, // < 10,800 seconds
  };
};
