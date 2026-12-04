import { useState, useEffect } from 'react';
import { getTimeUntilMidnight } from '../utils/date';

interface CountdownState {
  formatted: string;
  hours: number;
  minutes: number;
  seconds: number;
  isUnderThreeHours: boolean;
  totalMs: number;
}

export const useCountdown = (forceUnderThreeHours: boolean = false): CountdownState => {
  const [countdown, setCountdown] = useState<CountdownState>(() => {
    const data = getTimeUntilMidnight();
    return {
      ...data,
      isUnderThreeHours: forceUnderThreeHours || data.isUnderThreeHours,
    };
  });

  useEffect(() => {
    const update = () => {
      const data = getTimeUntilMidnight();
      setCountdown({
        ...data,
        isUnderThreeHours: forceUnderThreeHours || data.isUnderThreeHours,
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [forceUnderThreeHours]);

  return countdown;
};
