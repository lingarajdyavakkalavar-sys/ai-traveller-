import * as Linking from 'expo-linking';
import { Hotel } from '../types';

const BOOKING_URL = 'https://www.booking.com';
const MAKEMYTRIP_URL = 'https://www.makemytrip.com';
const AGODA_URL = 'https://www.agoda.com';
const GOIBIBO_URL = 'https://www.goibibo.com';

export const openBooking = (city?: string) => {
  if (city) {
    Linking.openURL(`${BOOKING_URL}/searchresults.html?ss=${encodeURIComponent(city)}`);
  } else {
    Linking.openURL(BOOKING_URL);
  }
};

export const openMakeMyTrip = (city?: string) => {
  if (city) {
    Linking.openURL(`${MAKEMYTRIP_URL}/hotels/hotel-listing/?city=${encodeURIComponent(city)}`);
  } else {
    Linking.openURL(MAKEMYTRIP_URL);
  }
};

export const openAgoda = (city?: string) => {
  if (city) {
    Linking.openURL(`${AGODA_URL}/search?cid=1696618&city=${encodeURIComponent(city)}`);
  } else {
    Linking.openURL(AGODA_URL);
  }
};

export const openGoibibo = (city?: string) => {
  if (city) {
    Linking.openURL(`${GOIBIBO_URL}/hotels/hotels-in-${encodeURIComponent(city.toLowerCase().replace(/\s+/g, '-'))}`);
  } else {
    Linking.openURL(GOIBIBO_URL);
  }
};

export const getMockHotels = (): Hotel[] => {
  return [
    {
      id: '1',
      name: 'Grand Hotel',
      address: 'City Center, Main Road',
      pricePerNight: 5000,
      rating: 4.5,
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
      bookingUrl: BOOKING_URL,
    },
    {
      id: '2',
      name: 'Budget Inn',
      address: 'Near Railway Station',
      pricePerNight: 2000,
      rating: 3.8,
      imageUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400',
      bookingUrl: MAKEMYTRIP_URL,
    },
    {
      id: '3',
      name: 'Luxury Resort',
      address: 'Beach Road',
      pricePerNight: 12000,
      rating: 4.8,
      imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400',
      bookingUrl: AGODA_URL,
    },
  ];
};

export const getHotelsByBudget = (budget: number): Hotel[] => {
  const allHotels = getMockHotels();
  return allHotels.filter(h => h.pricePerNight <= budget * 0.4);
};

export const searchHotels = async (city: string, minPrice: number, maxPrice: number): Promise<Hotel[]> => {
  return getMockHotels().filter(h => h.pricePerNight >= minPrice && h.pricePerNight <= maxPrice);
};
