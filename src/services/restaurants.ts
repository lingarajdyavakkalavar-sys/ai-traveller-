import * as Linking from 'expo-linking';
import { Restaurant } from '../types';

const GOOGLE_RESTAURANTS_URL = 'https://www.google.com/maps/search/restaurants+';

export const openRestaurantsOnMap = (location: string, cuisine?: string) => {
  const query = cuisine ? `${cuisine}+${location}` : `restaurants+${location}`;
  Linking.openURL(GOOGLE_RESTAURANTS_URL + encodeURIComponent(query));
};

export const openRestaurantDetails = (restaurantName: string) => {
  Linking.openURL(GOOGLE_RESTAURANTS_URL + encodeURIComponent(restaurantName));
};

export const getMockRestaurants = (): Restaurant[] => {
  return [
    {
      id: '1',
      name: 'Spice Garden',
      cuisine: 'Indian',
      pricePerPerson: 800,
      rating: 4.5,
      address: '123 Main Street, City Center',
      latitude: 0,
      longitude: 0,
    },
    {
      id: '2',
      name: 'Pizza Palace',
      cuisine: 'Italian',
      pricePerPerson: 600,
      rating: 4.2,
      address: '456 Oak Avenue',
      latitude: 0,
      longitude: 0,
    },
    {
      id: '3',
      name: 'Chinese Delight',
      cuisine: 'Chinese',
      pricePerPerson: 500,
      rating: 4.0,
      address: '789 Pine Road',
      latitude: 0,
      longitude: 0,
    },
    {
      id: '4',
      name: 'Local Dhaba',
      cuisine: 'North Indian',
      pricePerPerson: 300,
      rating: 3.8,
      address: 'Near Railway Station',
      latitude: 0,
      longitude: 0,
    },
    {
      id: '5',
      name: 'Seafood Special',
      cuisine: 'Coastal',
      pricePerPerson: 1200,
      rating: 4.6,
      address: 'Beach Road',
      latitude: 0,
      longitude: 0,
    },
  ];
};

export const getRestaurantsByBudget = (budget: number): Restaurant[] => {
  const allRestaurants = getMockRestaurants();
  return allRestaurants.filter(r => r.pricePerPerson <= budget * 0.3);
};

export const searchRestaurants = async (
  location: string,
  cuisine: string,
  maxPrice: number
): Promise<Restaurant[]> => {
  const allRestaurants = getMockRestaurants();
  return allRestaurants.filter(
    r => r.cuisine.toLowerCase().includes(cuisine.toLowerCase()) && r.pricePerPerson <= maxPrice
  );
};
