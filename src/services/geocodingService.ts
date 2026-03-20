import * as Location from 'expo-location';

function formatAddress(
  name: string,
  city: string,
  region: string,
  postalCode: string
): string {
  const parts = [name, city, region, postalCode].filter(Boolean);
  return parts.join(', ') || '';
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const addressResult = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });
    if (addressResult.length > 0) {
      const addr = addressResult[0];
      return formatAddress(
        addr.name ?? '',
        addr.city ?? '',
        addr.region ?? '',
        addr.postalCode ?? ''
      ) || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  } catch (error) {
    console.warn('Reverse geocode failed:', error);
  }
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}
