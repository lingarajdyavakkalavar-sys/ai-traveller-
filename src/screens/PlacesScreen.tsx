import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { Place } from '../types';
import { openDirections, getDirectionsUrl } from '../services/maps';
import * as Linking from 'expo-linking';

const PlacesScreen = () => {
  const { tripPlan, addPlace, removePlace, reorderPlaces } = useTrip();
  const [newPlaceName, setNewPlaceName] = useState('');
  const [newPlaceCost, setNewPlaceCost] = useState('');

  const handleAddPlace = () => {
    if (!newPlaceName.trim()) {
      Alert.alert('Error', 'Please enter a place name');
      return;
    }

    const newPlace: Place = {
      id: Date.now().toString(),
      name: newPlaceName.trim(),
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400',
      latitude: 0,
      longitude: 0,
      estimatedCost: parseInt(newPlaceCost) || 0,
      priority: (tripPlan?.places.length || 0) + 1,
    };

    addPlace(newPlace);
    setNewPlaceName('');
    setNewPlaceCost('');
  };

  const handleRemovePlace = (placeId: string) => {
    Alert.alert('Remove Place', 'Are you sure you want to remove this place?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removePlace(placeId) },
    ]);
  };

  const movePriority = (index: number, direction: 'up' | 'down') => {
    if (!tripPlan) return;
    const places = [...tripPlan.places];
    if (direction === 'up' && index > 0) {
      [places[index], places[index - 1]] = [places[index - 1], places[index]];
    } else if (direction === 'down' && index < places.length - 1) {
      [places[index], places[index + 1]] = [places[index + 1], places[index]];
    }
    const updatedPlaces = places.map((p, i) => ({ ...p, priority: i + 1 }));
    reorderPlaces(updatedPlaces);
  };

  const handleGetDirections = (place: Place) => {
    if (!tripPlan) return;
    openDirections(tripPlan.destination, place.name);
  };

  const handleViewOnMap = (placeName: string) => {
    Linking.openURL(`https://www.google.com/maps/search/${encodeURIComponent(placeName)}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Places to Visit</Text>
        <Text style={styles.subtitle}>Add attractions and set priorities</Text>
      </View>

      {tripPlan && (
        <View style={styles.addContainer}>
          <Text style={styles.sectionTitle}>Add New Place</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, styles.nameInput]}
              value={newPlaceName}
              onChangeText={setNewPlaceName}
              placeholder="Place name"
              placeholderTextColor="#999"
            />
            <TextInput
              style={[styles.input, styles.costInput]}
              value={newPlaceCost}
              onChangeText={setNewPlaceCost}
              placeholder="Cost"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>
          <TouchableOpacity style={styles.addButton} onPress={handleAddPlace}>
            <Text style={styles.addButtonText}>+ Add Place</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.placesList}>
        <Text style={styles.sectionTitle}>
          Your Itinerary ({tripPlan?.places.length || 0} places)
        </Text>
        
        {(!tripPlan || tripPlan.places.length === 0) && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📍</Text>
            <Text style={styles.emptyText}>No places added yet</Text>
            <Text style={styles.emptySubtext}>Add places to build your itinerary</Text>
          </View>
        )}

        {tripPlan?.places.map((place, index) => (
          <View key={place.id} style={styles.placeCard}>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityNumber}>{index + 1}</Text>
            </View>
            <View style={styles.placeInfo}>
              <Text style={styles.placeName}>{place.name}</Text>
              {place.estimatedCost > 0 && (
                <Text style={styles.placeCost}>Entry: ₹{place.estimatedCost}</Text>
              )}
            </View>
            <View style={styles.placeActions}>
              <TouchableOpacity
                style={styles.directionButton}
                onPress={() => handleGetDirections(place)}
              >
                <Text style={styles.directionButtonText}>🧭</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => handleViewOnMap(place.name)}
              >
                <Text style={styles.mapButtonText}>📍</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleRemovePlace(place.id)}
              >
                <Text style={styles.deleteButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.reorderButtons}>
              <TouchableOpacity
                style={[styles.reorderButton, index === 0 && styles.disabledButton]}
                onPress={() => movePriority(index, 'up')}
                disabled={index === 0}
              >
                <Text style={styles.reorderButtonText}>↑</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.reorderButton, index === (tripPlan?.places.length || 1) - 1 && styles.disabledButton]}
                onPress={() => movePriority(index, 'down')}
                disabled={index === (tripPlan?.places.length || 1) - 1}
              >
                <Text style={styles.reorderButtonText}>↓</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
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
    backgroundColor: '#7c3aed',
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
  addContainer: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  nameInput: {
    flex: 2,
  },
  costInput: {
    flex: 1,
  },
  addButton: {
    backgroundColor: '#7c3aed',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  placesList: {
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  placeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  priorityBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#7c3aed',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  priorityNumber: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  placeInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  placeCost: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  placeActions: {
    flexDirection: 'row',
    gap: 8,
  },
  directionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0891b2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  directionButtonText: {
    fontSize: 16,
  },
  mapButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#16a34a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapButtonText: {
    fontSize: 16,
  },
  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#dc2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  reorderButtons: {
    marginLeft: 8,
    gap: 4,
  },
  reorderButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reorderButtonText: {
    fontSize: 14,
    color: '#333',
  },
  disabledButton: {
    opacity: 0.3,
  },
});

export default PlacesScreen;
