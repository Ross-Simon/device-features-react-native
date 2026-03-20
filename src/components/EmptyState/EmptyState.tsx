import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './EmptyState.styles';

export default function EmptyState() {
  const { theme } = useTheme();
  const textColor = theme === 'dark' ? '#aaa' : '#666';

  return (
    <View style={styles.container}>
      <Text style={[styles.emoji, { opacity: theme === 'dark' ? 0.8 : 1 }]}>🧭</Text>
      <Text style={[styles.text, { color: textColor }]}>No Entries yet</Text>
      <Text style={[styles.subtext, { color: theme === 'dark' ? '#888' : '#999' }]}>
        Pack your first trip now!
      </Text>
    </View>
  );
}
