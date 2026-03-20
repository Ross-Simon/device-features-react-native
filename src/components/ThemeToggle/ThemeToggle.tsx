import React, { useEffect, useRef } from 'react';
import { Pressable, View, Text, Animated } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { styles } from './ThemeToggle.styles';

const PADDING = 4;
const INDICATOR_SIZE = 28;
const SLIDE_DISTANCE = INDICATOR_SIZE + PADDING;
const TRACK_WIDTH = PADDING * 2 + INDICATOR_SIZE + SLIDE_DISTANCE;
const TRACK_HEIGHT = INDICATOR_SIZE + PADDING * 2;

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const slideAnim = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: isDark ? 1 : 0,
      useNativeDriver: true,
      tension: 80,
      friction: 12,
    }).start();
  }, [isDark, slideAnim]);

  const translateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [PADDING, PADDING + SLIDE_DISTANCE],
  });

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityLabel={isDark ? 'Switch to day mode' : 'Switch to night mode'}
      accessibilityRole="switch"
      style={({ pressed }) => [
        styles.track,
        isDark && styles.trackDark,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.labels} pointerEvents="none">
        <Text
          style={[
            styles.label,
            isDark && styles.labelDark,
            !isDark && styles.labelActive,
          ]}
        >
          ☀️
        </Text>
        <Text
          style={[
            styles.label,
            isDark && styles.labelDark,
            isDark && styles.labelActiveDark,
          ]}
        >
          🌙
        </Text>
      </View>
      <Animated.View
        style={[
          styles.indicator,
          isDark && styles.indicatorDark,
          { transform: [{ translateX }] },
        ]}
      />
    </Pressable>
  );
}
