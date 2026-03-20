import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { useTheme } from '../context/ThemeContext';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import AddTravelEntryScreen from '../screens/AddTravelEntryScreen/AddTravelEntryScreen';
import EntryDetailScreen from '../screens/EntryDetailScreen/EntryDetailScreen';
import ThemeToggle from '../components/ThemeToggle/ThemeToggle';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? '#1a1a1a' : '#fff',
        },
        headerTintColor: isDark ? '#fff' : '#000',
        headerRight: () => <ThemeToggle />,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: '🧳 Pocket Trips' }}
      />
      <Stack.Screen
        name="AddTravelEntry"
        component={AddTravelEntryScreen}
        options={{ title: 'Add Trip' }}
      />
      <Stack.Screen
        name="EntryDetail"
        component={EntryDetailScreen}
        options={{ title: 'Trip Details' }}
      />
    </Stack.Navigator>
  );
}
