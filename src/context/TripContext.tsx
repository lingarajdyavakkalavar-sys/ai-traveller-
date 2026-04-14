import React, { createContext, useContext, useState, ReactNode } from 'react';
import { TripPlan, Budget, Place, Hotel, Restaurant, CostBreakdown } from '../types';

interface TripContextType {
  tripPlan: TripPlan | null;
  setTripPlan: (plan: TripPlan | null) => void;
  updateBudget: (budget: Budget) => void;
  addPlace: (place: Place) => void;
  removePlace: (placeId: string) => void;
  reorderPlaces: (places: Place[]) => void;
  addHotel: (hotel: Hotel) => void;
  removeHotel: (hotelId: string) => void;
  addRestaurant: (restaurant: Restaurant) => void;
  removeRestaurant: (restaurantId: string) => void;
  getCostBreakdown: () => CostBreakdown;
  clearTrip: () => void;
}

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);

  const updateBudget = (budget: Budget) => {
    if (tripPlan) {
      setTripPlan({ ...tripPlan, budget });
    }
  };

  const addPlace = (place: Place) => {
    if (tripPlan) {
      setTripPlan({ ...tripPlan, places: [...tripPlan.places, place] });
    }
  };

  const removePlace = (placeId: string) => {
    if (tripPlan) {
      setTripPlan({
        ...tripPlan,
        places: tripPlan.places.filter(p => p.id !== placeId),
      });
    }
  };

  const reorderPlaces = (places: Place[]) => {
    if (tripPlan) {
      setTripPlan({ ...tripPlan, places });
    }
  };

  const addHotel = (hotel: Hotel) => {
    if (tripPlan) {
      setTripPlan({ ...tripPlan, hotels: [...tripPlan.hotels, hotel] });
    }
  };

  const removeHotel = (hotelId: string) => {
    if (tripPlan) {
      setTripPlan({
        ...tripPlan,
        hotels: tripPlan.hotels.filter(h => h.id !== hotelId),
      });
    }
  };

  const addRestaurant = (restaurant: Restaurant) => {
    if (tripPlan) {
      setTripPlan({ ...tripPlan, restaurants: [...tripPlan.restaurants, restaurant] });
    }
  };

  const removeRestaurant = (restaurantId: string) => {
    if (tripPlan) {
      setTripPlan({
        ...tripPlan,
        restaurants: tripPlan.restaurants.filter(r => r.id !== restaurantId),
      });
    }
  };

  const getCostBreakdown = (): CostBreakdown => {
    if (!tripPlan) {
      return { hotels: 0, restaurants: 0, places: 0, transport: 0, misc: 0, total: 0 };
    }

    const hotels = tripPlan.hotels.reduce((sum, h) => sum + h.pricePerNight * tripPlan.days, 0);
    const restaurants = tripPlan.restaurants.reduce((sum, r) => sum + r.pricePerPerson * tripPlan.days, 0);
    const places = tripPlan.places.reduce((sum, p) => sum + p.estimatedCost, 0);
    const transport = tripPlan.budget.transport;
    const misc = tripPlan.budget.misc;
    const total = hotels + restaurants + places + transport + misc;

    return { hotels, restaurants, places, transport, misc, total };
  };

  const clearTrip = () => {
    setTripPlan(null);
  };

  return (
    <TripContext.Provider
      value={{
        tripPlan,
        setTripPlan,
        updateBudget,
        addPlace,
        removePlace,
        reorderPlaces,
        addHotel,
        removeHotel,
        addRestaurant,
        removeRestaurant,
        getCostBreakdown,
        clearTrip,
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
};
