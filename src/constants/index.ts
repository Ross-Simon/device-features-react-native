export const STORAGE_KEYS = {
  TRAVEL_ENTRIES: '@PocketTrips:entries',
  THEME_PREFERENCE: '@PocketTrips:theme',
} as const;

export const NOTIFICATION_CHANNEL_ID = 'pocket-trips-saves';

export const COLORS = {
  primary: '#0D9488',
  primaryDark: '#0F766E',
  save: '#059669',
  accent: '#F59E0B',
} as const;

export const NOTIFICATION_MESSAGES = [
  (address: string) => `🧳 Packed! "${address}" is now in your pocket.`,
  (address: string) => `✨ Adventure saved! Your trip to ${address} is ready to revisit.`,
  (address: string) => `📍 Pocket Trips: ${address} — added to your collection!`,
  (address: string) => `🎒 Another memory packed! ${address} is in your pocket.`,
];
