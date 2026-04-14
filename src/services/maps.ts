import * as Linking from 'expo-linking';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps/dir/';

export const openDirections = (
  origin: string,
  destination: string,
  travelMode: 'driving' | 'walking' | 'transit' | 'bicycling' = 'driving'
) => {
  const url = `${GOOGLE_MAPS_URL}${encodeURIComponent(origin)}/${encodeURIComponent(destination)}/${travelMode}`;
  Linking.openURL(url);
};

export const openPlaceOnMap = (placeName: string) => {
  const url = `${GOOGLE_MAPS_URL}${encodeURIComponent(placeName)}`;
  Linking.openURL(url);
};

export const getDirectionsUrl = (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number },
  travelMode: 'driving' | 'walking' | 'transit' | 'bicycling' = 'driving'
): string => {
  return `${GOOGLE_MAPS_URL}${origin.lat},${origin.lng}/${destination.lat},${destination.lng}/${travelMode}`;
};
