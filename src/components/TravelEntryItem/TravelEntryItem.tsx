import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import type { TravelEntry } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './TravelEntryItem.styles';

interface TravelEntryItemProps {
  entry: TravelEntry;
  onPress?: (entry: TravelEntry) => void;
  onRemove: (id: string) => void;
}

export default function TravelEntryItem({ entry, onPress, onRemove }: TravelEntryItemProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        isDark && styles.containerDark,
        pressed && styles.containerPressed,
      ]}
      onPress={() => onPress?.(entry)}
    >
      <Image source={{ uri: entry.imageUri }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.address, isDark && styles.addressDark]} numberOfLines={2}>
          {entry.address}
        </Text>
        <Pressable
          style={({ pressed }) => [styles.removeButton, pressed && styles.removeButtonPressed]}
          onPress={() => onRemove(entry.id)}
        >
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
