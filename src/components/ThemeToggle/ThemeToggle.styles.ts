import { StyleSheet } from 'react-native';

const PADDING = 4;
const INDICATOR_SIZE = 28;
const SLIDE_DISTANCE = INDICATOR_SIZE + PADDING;
const TRACK_WIDTH = PADDING * 2 + INDICATOR_SIZE + SLIDE_DISTANCE;
const TRACK_HEIGHT = INDICATOR_SIZE + PADDING * 2;

export const styles = StyleSheet.create({
  track: {
    marginRight: 8,
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: 'rgba(13, 148, 136, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(13, 148, 136, 0.3)',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  trackDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  pressed: {
    opacity: 0.9,
  },
  labels: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    paddingHorizontal: 8,
  },
  label: {
    fontSize: 10,
    color: 'rgba(0, 0, 0, 0.45)',
    fontWeight: '600',
  },
  labelDark: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  labelActive: {
    color: '#0D9488',
  },
  labelActiveDark: {
    color: '#2dd4bf',
  },
  indicator: {
    position: 'absolute',
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    borderRadius: INDICATOR_SIZE / 2,
    backgroundColor: '#fff',
    left: 0,
    top: PADDING,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  indicatorDark: {
    backgroundColor: '#1e293b',
    shadowColor: '#000',
    shadowOpacity: 0.3,
  },
});
