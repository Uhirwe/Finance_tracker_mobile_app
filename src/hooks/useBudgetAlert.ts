import { useEffect, useRef } from 'react';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const useBudgetAlert = (spent: number, budget: number, enabled = true) => {
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (!enabled || budget <= 0) return;

    const requestPermissions = async () => {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('budget', {
          name: 'Budget Alerts',
          importance: Notifications.AndroidImportance.HIGH,
        });
      }
      const { status } = await Notifications.requestPermissionsAsync();
      return status === 'granted';
    };

    const checkBudget = async () => {
      const granted = await requestPermissions();
      if (!granted) return;

      const ratio = spent / budget;
      if (ratio >= 0.8 && ratio < 1 && !notifiedRef.current) {
        notifiedRef.current = true;
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Budget Warning',
            body: `You've used ${Math.round(ratio * 100)}% of your monthly budget.`,
            sound: true,
          },
          trigger: null,
        });
      }
      if (ratio >= 1) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Budget Exceeded',
            body: 'You have exceeded your monthly budget. Review your spending.',
            sound: true,
          },
          trigger: null,
        });
      }
    };

    checkBudget();
  }, [spent, budget, enabled]);
};
