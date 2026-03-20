import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
  Alert,
  Image,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useTravelEntries } from '../../context/TravelEntriesContext';
import { useTheme } from '../../context/ThemeContext';
import { usePermissions } from '../../hooks/usePermissions';
import { reverseGeocode } from '../../services/geocodingService';
import { sendLocalNotification } from '../../services/notificationService';
import { NOTIFICATION_MESSAGES } from '../../constants';
import { isValidTravelEntry } from '../../utils/validators';
import { styles } from './AddTravelEntryScreen.styles';

type AddTravelEntryNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddTravelEntry'
>;

interface AddTravelEntryScreenProps {
  navigation: AddTravelEntryNavigationProp;
}

export default function AddTravelEntryScreen({ navigation }: AddTravelEntryScreenProps) {
  const { addEntry } = useTravelEntries();
  const { theme } = useTheme();
  const { requestAll } = usePermissions();

  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null);
  const [address, setAddress] = useState<string>('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    requestAll();
  }, [requestAll]);

  const getLocationAndAddress = useCallback(async () => {
    setGeocoding(true);
    setError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission is required to get the address.');
        setGeocoding(false);
        return;
      }
      const locationData = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const lat = locationData.coords.latitude;
      const lng = locationData.coords.longitude;
      setLatitude(lat);
      setLongitude(lng);
      const addr = await reverseGeocode(lat, lng);
      setAddress(addr);
    } catch (err) {
      setError('Could not get location or address.');
      setAddress('');
    } finally {
      setGeocoding(false);
    }
  }, []);

  const takePicture = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Camera permission is needed to take photos.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
      if (asset.width != null && asset.height != null) {
        setImageSize({ width: asset.width, height: asset.height });
      } else {
        setImageSize(null);
      }
      await getLocationAndAddress();
    }
  }, [getLocationAndAddress]);

  const handleSave = useCallback(async () => {
    if (!isValidTravelEntry({ imageUri, address })) {
      Alert.alert(
        'Nothing to Pack!',
        'Please take a picture first before packing.'
      );
      return;
    }
    if (!imageUri || !address || latitude === null || longitude === null) {
      Alert.alert(
        'Nothing to Pack!',
        'Missing required data. Please try taking a picture again.'
      );
      return;
    }
    setLoading(true);
    try {
      await addEntry({
        imageUri,
        address,
        latitude,
        longitude,
      });
      const message = NOTIFICATION_MESSAGES[Math.floor(Math.random() * NOTIFICATION_MESSAGES.length)](address);
      await sendLocalNotification('🧳 Pocket Trips', message);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (err) {
      Alert.alert('Error', 'Failed to save entry. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [imageUri, address, latitude, longitude, addEntry, navigation]);

  const handleBack = useCallback(() => {
    if (imageUri) {
      Alert.alert(
        'Discard this trip?',
        'Your photo and address will not be saved. Are you sure?',
        [
          { text: 'Keep', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
        ]
      );
    } else {
      navigation.goBack();
    }
  }, [navigation, imageUri]);

  const containerStyle = [styles.container, theme === 'dark' && styles.containerDark];

  const maxWidth = screenWidth - 40;
  const maxHeight = screenHeight * 0.6;
  const previewStyle =
    imageUri && imageSize
      ? (() => {
        const scale = Math.min(
          0.9,
          maxWidth / imageSize.width,
          maxHeight / imageSize.height
        );
        const width = imageSize.width * scale;
        const height = imageSize.height * scale;
        return { width, height, borderRadius: 12, backgroundColor: '#eee' };
      })()
      : styles.preview;

  return (
    <ScrollView style={containerStyle} contentContainerStyle={styles.content}>
      <View style={styles.imageSection}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={previewStyle} resizeMode="contain" />
        ) : (
          <View style={[styles.placeholder, theme === 'dark' && styles.placeholderDark]}>
            <Text style={styles.placeholderEmoji}>📸</Text>
            <Text style={[styles.placeholderText, theme === 'dark' && styles.placeholderTextDark]}>
              Capture your adventure
            </Text>
          </View>
        )}
        <Pressable
          style={({ pressed }) => [styles.actionButton, pressed && styles.actionButtonPressed]}
          onPress={takePicture}
        >
          <Text style={styles.actionButtonText}>📷 Snap</Text>
        </Pressable>
      </View>

      {geocoding && (
        <View style={styles.geocodingRow}>
          <ActivityIndicator size="small" />
          <Text style={styles.geocodingText}>📍 Finding your spot...</Text>
        </View>
      )}

      {address ? (
        <View style={[styles.addressSection, theme === 'dark' && styles.addressSectionDark]}>
          <Text style={[styles.addressLabel, theme === 'dark' && styles.addressLabelDark]}>
            📍 Where you were
          </Text>
          <Text style={[styles.addressText, theme === 'dark' && styles.addressTextDark]}>
            {address}
          </Text>
        </View>
      ) : null}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <View style={styles.saveRow}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={handleBack}
        >
          <Text style={styles.backButtonText}>{imageUri ? 'Cancel' : 'Back'}</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
            loading && styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.saveButtonText}>🧳 Pack it!</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}
