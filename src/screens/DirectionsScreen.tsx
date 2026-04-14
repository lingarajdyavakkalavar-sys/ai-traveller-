import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { openDirections, getDirectionsUrl } from '../services/maps';

const DirectionsScreen = () => {
  const { tripPlan } = useTrip();
  const [origin, setOrigin] = useState(tripPlan?.destination || '');
  const [destination, setDestination] = useState('');

  const handleGetDirections = (travelMode: 'driving' | 'walking' | 'transit' | 'bicycling') => {
    if (!origin.trim() || !destination.trim()) {
      Alert.alert('Error', 'Please enter both origin and destination');
      return;
    }
    openDirections(origin, destination, travelMode);
  };

  const handleGetDirectionsToPlace = (placeName: string) => {
    if (!tripPlan || !placeName) return;
    openDirections(tripPlan.destination, placeName);
  };

  const travelModes = [
    { mode: 'driving' as const, icon: '🚗', label: 'Drive' },
    { mode: 'walking' as const, icon: '🚶', label: 'Walk' },
    { mode: 'transit' as const, icon: '🚇', label: 'Transit' },
    { mode: 'bicycling' as const, icon: '🚴', label: 'Bike' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Directions</Text>
        <Text style={styles.subtitle}>Get directions to places</Text>
      </View>

      <View style={styles.directionsForm}>
        <Text style={styles.sectionTitle}>Get Directions</Text>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>From</Text>
          <TextInput
            style={styles.input}
            value={origin}
            onChangeText={setOrigin}
            placeholder="Starting location"
            placeholderTextColor="#999"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>To</Text>
          <TextInput
            style={styles.input}
            value={destination}
            onChangeText={setDestination}
            placeholder="Destination"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.travelModes}>
          {travelModes.map((tm) => (
            <TouchableOpacity
              key={tm.mode}
              style={styles.modeButton}
              onPress={() => handleGetDirections(tm.mode)}
            >
              <Text style={styles.modeIcon}>{tm.icon}</Text>
              <Text style={styles.modeLabel}>{tm.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.openMapsButton}
          onPress={() => {
            if (origin && destination) {
              Linking.openURL(`https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}`);
            }
          }}
        >
          <Text style={styles.openMapsButtonText}>🗺️ Open in Google Maps</Text>
        </TouchableOpacity>
      </View>

      {tripPlan && tripPlan.places.length > 0 && (
        <View style={styles.placesSection}>
          <Text style={styles.sectionTitle}>Directions to Your Places</Text>
          <Text style={styles.subtitle}>Get directions to places in your itinerary</Text>
          
          {tripPlan.places.map((place, index) => (
            <View key={place.id} style={styles.placeCard}>
              <View style={styles.placeInfo}>
                <Text style={styles.placePriority}>#{index + 1}</Text>
                <Text style={styles.placeName}>{place.name}</Text>
              </View>
              <View style={styles.placeActions}>
                <TouchableOpacity
                  style={styles.directionsButton}
                  onPress={() => handleGetDirectionsToPlace(place.name)}
                >
                  <Text style={styles.directionsButtonText}>🧭</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.mapButton}
                  onPress={() => Linking.openURL(`https://www.google.com/maps/search/${encodeURIComponent(place.name)}`)}
                >
                  <Text style={styles.mapButtonText}>📍</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Tips</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            💡 Use the priority buttons to reorder places in your itinerary for the most efficient travel route.
          </Text>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            📍 Tap the map icon to view a place directly on Google Maps.
          </Text>
        </View>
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
    backgroundColor: '#0891b2',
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
  directionsForm: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  travelModes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modeButton: {
    flex: 1,
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  modeIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  modeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  openMapsButton: {
    backgroundColor: '#0891b2',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  openMapsButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  placesSection: {
    margin: 16,
    marginTop: 0,
  },
  placeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  placeInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  placePriority: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0891b2',
    marginRight: 12,
  },
  placeName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  placeActions: {
    flexDirection: 'row',
    gap: 8,
  },
  directionsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0891b2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  directionsButtonText: {
    fontSize: 18,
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
  infoSection: {
    margin: 16,
    marginTop: 0,
  },
  tipCard: {
    backgroundColor: '#fff7ed',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  tipText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default DirectionsScreen;
