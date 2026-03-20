import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  containerDark: {
    backgroundColor: '#1a1a1a',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  image: {
    borderRadius: 12,
    backgroundColor: '#eee',
    alignSelf: 'center',
  },
  detailsSection: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
  },
  detailsSectionDark: {
    backgroundColor: '#2d2d2d',
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  labelDark: {
    color: '#999',
  },
  address: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  addressDark: {
    color: '#e0e0e0',
  },
  date: {
    fontSize: 14,
    color: '#555',
  },
  dateDark: {
    color: '#bbb',
  },
});
