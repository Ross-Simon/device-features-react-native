import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { requestNotificationPermissions } from '../services/notificationService';

export function usePermissions() {
  const [cameraGranted, setCameraGranted] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [notificationGranted, setNotificationGranted] = useState(false);

  const requestCamera = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    setCameraGranted(status === 'granted');
    return status === 'granted';
  }, []);

  const requestLocation = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setLocationGranted(status === 'granted');
    return status === 'granted';
  }, []);

  const requestNotification = useCallback(async () => {
    const granted = await requestNotificationPermissions();
    setNotificationGranted(granted);
    return granted;
  }, []);

  const requestAll = useCallback(async () => {
    const [cam, loc, notif] = await Promise.all([
      requestCamera(),
      requestLocation(),
      requestNotification(),
    ]);
    return { camera: cam, location: loc, notification: notif };
  }, [requestCamera, requestLocation, requestNotification]);

  return {
    cameraGranted,
    locationGranted,
    notificationGranted,
    requestCamera,
    requestLocation,
    requestNotification,
    requestAll,
  };
}
