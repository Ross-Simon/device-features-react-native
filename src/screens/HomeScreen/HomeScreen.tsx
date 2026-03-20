import React from 'react';
import { View, FlatList, Pressable, Text, Alert } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../types';
import { useTravelEntries } from '../../context/TravelEntriesContext';
import { useTheme } from '../../context/ThemeContext';
import TravelEntryItem from '../../components/TravelEntryItem/TravelEntryItem';
import EmptyState from '../../components/EmptyState/EmptyState';
import { styles } from './HomeScreen.styles';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { entries, loading, removeEntry } = useTravelEntries();
  const { theme } = useTheme();

  const handleAdd = () => {
    navigation.navigate('AddTravelEntry');
  };

  const handleRemove = (id: string) => {
    Alert.alert(
      'Remove from pocket?',
      'This trip will be removed from your pocket. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeEntry(id) },
      ]
    );
  };

  const handleEntryPress = (entry: (typeof entries)[0]) => {
    navigation.navigate('EntryDetail', { entry });
  };

  const renderItem = ({ item }: { item: (typeof entries)[0] }) => (
    <TravelEntryItem entry={item} onPress={handleEntryPress} onRemove={handleRemove} />
  );

  const ListEmptyComponent = loading ? null : <EmptyState />;

  const containerStyle = [
    styles.container,
    theme === 'dark' && styles.containerDark,
  ];

  return (
    <View style={containerStyle}>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={ListEmptyComponent}
        contentContainerStyle={entries.length === 0 ? styles.emptyList : styles.list}
      />
      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        onPress={handleAdd}
      >
        <Text style={styles.addButtonText}>🧳 Pack a Trip</Text>
      </Pressable>
    </View>
  );
}
