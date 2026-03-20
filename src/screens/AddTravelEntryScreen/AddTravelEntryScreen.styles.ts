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
    padding: 20,
    paddingBottom: 40,
  },
  imageSection: {
    marginBottom: 20,
  },
  preview: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    backgroundColor: '#eee',
  },
  placeholder: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderDark: {
    backgroundColor: '#2d2d2d',
  },
  placeholderEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  placeholderText: {
    color: '#999',
    fontSize: 16,
  },
  placeholderTextDark: {
    color: '#888',
  },
  actionButton: {
    marginTop: 12,
    paddingVertical: 14,
    backgroundColor: '#0D9488',
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonPressed: {
    opacity: 0.9,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  geocodingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  geocodingText: {
    fontSize: 14,
    color: '#666',
  },
  addressSection: {
    marginBottom: 24,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  addressSectionDark: {
    backgroundColor: '#2d2d2d',
  },
  addressLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  addressLabelDark: {
    color: '#999',
  },
  addressText: {
    fontSize: 14,
    color: '#333',
  },
  addressTextDark: {
    color: '#e0e0e0',
  },
  errorText: {
    fontSize: 14,
    color: '#e74c3c',
    marginBottom: 12,
  },
  saveRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  backButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
    alignItems: 'center',
  },
  backButtonPressed: {
    opacity: 0.9,
  },
  backButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#059669',
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonPressed: {
    opacity: 0.9,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
