import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    alignItems: 'center',
  },
  containerDark: {
    backgroundColor: '#2d2d2d',
  },
  containerPressed: {
    opacity: 0.9,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  address: {
    fontSize: 14,
    color: '#333',
  },
  addressDark: {
    color: '#e0e0e0',
  },
  removeButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    marginTop: 8,
  },
  removeButtonPressed: {
    opacity: 0.8,
  },
  removeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
