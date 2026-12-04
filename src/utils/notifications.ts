// Browser Notification API Wrapper for The System

export async function requestNotificationPermission(): Promise<boolean> {
  if (!('Notification' in window)) {
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

export function isNotificationGranted(): boolean {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  return Notification.permission === 'granted';
}

export function sendSystemNotification(title: string, options?: NotificationOptions): boolean {
  if (!isNotificationGranted()) {
    return false;
  }

  try {
    const defaultOptions: NotificationOptions = {
      icon: '/icons/icon-192.svg',
      badge: '/favicon.svg',
      silent: false,
      ...options,
    };

    new Notification(title, defaultOptions);
    return true;
  } catch {
    return false;
  }
}
