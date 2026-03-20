import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { TravelEntriesProvider } from './src/context/TravelEntriesContext';
import AppNavigator from './src/navigation/AppNavigator';

function AppContent() {
  const { theme } = useTheme();
  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TravelEntriesProvider>
        <NavigationContainer>
          <AppContent />
        </NavigationContainer>
      </TravelEntriesProvider>
    </ThemeProvider>
  );
}
