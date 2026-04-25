import { useEffect, useRef } from 'react';

export const useNotifications = (enabled: boolean, reminderTime: string, taskCompletedToday: boolean, taskName: string) => {
  const timerRef = useRef<number | null>(null);

  const requestPermission = async () => {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  };

  const showNotification = (title: string, body: string) => {
    console.log('Attempting notification:', Notification.permission);
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: '/vite.svg', 
      });
    }
  };


  useEffect(() => {
    if (!enabled || taskCompletedToday) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const checkReminder = () => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      console.log(`Checking reminder: ${currentTime} vs ${reminderTime}`);

      if (currentTime === reminderTime) {
        showNotification(
          "HabitSnap Reminder!",
          `Don't forget to complete your task: ${taskName}`
        );
        // We fired the notification. To avoid firing it 6 times in the same minute (since we check every 10s),
        // we could use a ref to track the last fired minute, but clearInterval + restart is also okay.
        if (timerRef.current) clearInterval(timerRef.current);
        
        // Wait until next minute to resume checking
        setTimeout(() => {
          timerRef.current = window.setInterval(checkReminder, 10000);
        }, 61000);
      }
    };

    // Check every 10 seconds for better accuracy
    timerRef.current = window.setInterval(checkReminder, 10000);

    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [enabled, reminderTime, taskCompletedToday, taskName]);

  return { requestPermission };
};
