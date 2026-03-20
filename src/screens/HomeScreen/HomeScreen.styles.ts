import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
  },
  list: {
    paddingVertical: 16,
    paddingBottom: 100,
  },
  emptyList: {
    flex: 1,
    paddingBottom: 100,
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    paddingVertical: 16,
    backgroundColor: '#0D9488',
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonPressed: {
    opacity: 0.9,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
