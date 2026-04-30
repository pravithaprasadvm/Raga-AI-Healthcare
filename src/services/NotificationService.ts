export class NotificationService {
  static async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.warn('Browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  static async registerServiceWorker(): Promise<void> {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      } catch (err) {
        console.error('ServiceWorker registration failed: ', err);
      }
    }
  }

  /**
   * For the mock environment, we trigger a local notification directly since we don't
   * have a backend connected to FCM to send remote WebPush payloads.
   */
  static async triggerLocalNotification(title: string, options?: NotificationOptions) {
    const hasPermission = await this.requestPermission();
    if (!hasPermission) return;

    // Use Service Worker if available for reliable background behavior, otherwise fallback to HTML5 api.
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      registration.showNotification(title, {
        icon: '/vite.svg',
        // @ts-ignore
        vibrate: [200, 100, 200, 100, 200, 100, 200],
        ...options
      });
    } else {
      new Notification(title, options);
    }
  }
}
