import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert, Linking,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { getMockRestaurants, openRestaurantsOnMap } from '../services/restaurants';
import { Restaurant } from '../types';

const RestaurantsScreen = () => {
  const { tripPlan, addRestaurant, removeRestaurant } = useTrip();
  const [restaurants] = useState(getMockRestaurants());

  const handleAddToTrip = (restaurant: Restaurant) => {
    addRestaurant(restaurant);
    Alert.alert('Added', `${restaurant.name} added to your trip`);
  };

  const handleRemoveFromTrip = (restaurantId: string) => {
    Alert.alert('Remove', 'Remove this restaurant from your trip?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeRestaurant(restaurantId) },
    ]);
  };

  const handleViewOnMap = (name: string) => {
    if (!tripPlan) return;
    openRestaurantsOnMap(tripPlan.destination, name);
  };

  const budget = tripPlan?.budget.food || 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Restaurants</Text>
        <Text style={styles.subtitle}>Find best dining options</Text>
        {tripPlan && (
          <Text style={styles.budgetText}>Food Budget: ₹{budget}</Text>
        )}
      </View>

      <View style={styles.searchSection}>
        <Text style={styles.sectionTitle}>Find Restaurants</Text>
        <TouchableOpacity
          style={styles.googleButton}
          onPress={() => tripPlan && openRestaurantsOnMap(tripPlan.destination)}
        >
          <Text style={styles.googleButtonText}>🔍 Search on Google Maps</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.restaurantsList}>
        <Text style={styles.sectionTitle}>Suggested Restaurants</Text>
        {restaurants.map((restaurant) => (
          <View key={restaurant.id} style={styles.restaurantCard}>
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>
              <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
              <Text style={styles.restaurantAddress}>{restaurant.address}</Text>
              <View style={styles.restaurantDetails}>
                <Text style={styles.restaurantPrice}>₹{restaurant.pricePerPerson}/person</Text>
                <Text style={styles.restaurantRating}>★ {restaurant.rating}</Text>
              </View>
            </View>
            <View style={styles.restaurantActions}>
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => handleViewOnMap(restaurant.name)}
              >
                <Text style={styles.mapButtonText}>📍</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => handleAddToTrip(restaurant)}
              >
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      {tripPlan && tripPlan.restaurants.length > 0 && (
        <View style={styles.selectedSection}>
          <Text style={styles.sectionTitle}>Selected Restaurants</Text>
          {tripPlan.restaurants.map((restaurant) => (
            <View key={restaurant.id} style={styles.selectedCard}>
              <View style={styles.selectedInfo}>
                <Text style={styles.selectedName}>{restaurant.name}</Text>
                <Text style={styles.selectedPrice}>
                  ₹{restaurant.pricePerPerson} × {tripPlan.days} days = ₹{restaurant.pricePerPerson * tripPlan.days}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemoveFromTrip(restaurant.id)}
              >
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#ea580c',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  budgetText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginTop: 8,
  },
  searchSection: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  googleButton: {
    backgroundColor: '#4285f4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  googleButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  restaurantsList: {
    padding: 16,
    paddingTop: 0,
  },
  restaurantCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  restaurantCuisine: {
    fontSize: 14,
    color: '#ea580c',
    marginTop: 2,
  },
  restaurantAddress: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  restaurantDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  restaurantPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  restaurantRating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f59e0b',
  },
  restaurantActions: {
    justifyContent: 'center',
    gap: 8,
  },
  mapButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16a34a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapButtonText: {
    fontSize: 18,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ea580c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  selectedSection: {
    padding: 16,
    paddingTop: 0,
  },
  selectedCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedInfo: {
    flex: 1,
  },
  selectedName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  selectedPrice: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#dc2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default RestaurantsScreen;
