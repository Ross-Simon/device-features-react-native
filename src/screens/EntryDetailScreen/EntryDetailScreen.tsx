import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './EntryDetailScreen.styles';

type EntryDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'EntryDetail'>;

export default function EntryDetailScreen({ route }: EntryDetailScreenProps) {
  const { entry } = route.params;
  const { theme } = useTheme();
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const isDark = theme === 'dark';

  const imageWidth = screenWidth - 32;
  const imageHeight = Math.min(screenHeight * 0.5, imageWidth * 1.5);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const containerStyle = [styles.container, isDark && styles.containerDark];

  return (
    <ScrollView style={containerStyle} contentContainerStyle={styles.content}>
      <Image
        source={{ uri: entry.imageUri }}
        style={[styles.image, { width: imageWidth, height: imageHeight }]}
        resizeMode="contain"
      />
      <View style={[styles.detailsSection, isDark && styles.detailsSectionDark]}>
        <Text style={[styles.label, isDark && styles.labelDark]}>📍 Where you were</Text>
        <Text style={[styles.address, isDark && styles.addressDark]}>{entry.address}</Text>
      </View>
      <View style={[styles.detailsSection, isDark && styles.detailsSectionDark]}>
        <Text style={[styles.label, isDark && styles.labelDark]}>🧳 Packed on</Text>
        <Text style={[styles.date, isDark && styles.dateDark]}>
          {formatDate(entry.createdAt)}
        </Text>
      </View>
    </ScrollView>
  );
}
