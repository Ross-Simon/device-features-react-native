import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import * as Device from 'expo-device';
import { NOTIFICATION_CHANNEL_ID } from '../constants';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function setupNotificationChannel(): Promise<void> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL_ID, {
      name: 'Pocket Trips',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#0D9488',
    });
  }
}

export async function requestNotificationPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    return false;
  }
  await setupNotificationChannel();
  const { granted: existingPermission } = await Notifications.getPermissionsAsync();
  let finalPermission = existingPermission;
  if (!existingPermission) {
    const { granted: newPermission } = await Notifications.requestPermissionsAsync();
    finalPermission = newPermission;
  }
  return finalPermission ?? false;
}

export async function sendLocalNotification(title: string, body: string): Promise<void> {
  await setupNotificationChannel();
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: 'default',
      ...(Platform.OS === 'android' && { channelId: NOTIFICATION_CHANNEL_ID }),
    },
    trigger: null,
  });
}
