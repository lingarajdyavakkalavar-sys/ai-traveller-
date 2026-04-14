import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Image,
  Linking,
} from 'react-native';
import { searchPlaces, getPlaceDetails } from '../services/wikipedia';
import { openPlaceOnMap } from '../services/maps';

const ExploreScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [placeDetails, setPlaceDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const results = await searchPlaces(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    }
    setLoading(false);
  };

  const handlePlaceSelect = async (place: any) => {
    setSelectedPlace(place);
    setDetailsLoading(true);
    try {
      const details = await getPlaceDetails(place.title);
      setPlaceDetails(details);
    } catch (error) {
      console.error('Details error:', error);
    }
    setDetailsLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Places</Text>
        <Text style={styles.subtitle}>Search and discover destinations</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search for a place..."
          placeholderTextColor="#999"
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />
      ) : (
        <View style={styles.results}>
          {searchResults.length > 0 ? (
            searchResults.map((place, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.placeCard,
                  selectedPlace?.title === place.title && styles.selectedCard,
                ]}
                onPress={() => handlePlaceSelect(place)}
              >
                <Text style={styles.placeTitle}>{place.title}</Text>
                <Text style={styles.placeDescription} numberOfLines={2}>
                  {place.description || 'Tap to learn more'}
                </Text>
              </TouchableOpacity>
            ))
          ) : searchQuery ? (
            <Text style={styles.noResults}>No places found. Try a different search.</Text>
          ) : null}
        </View>
      )}

      {detailsLoading ? (
        <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />
      ) : placeDetails && selectedPlace ? (
        <View style={styles.detailsContainer}>
          <ScrollView>
            {placeDetails.images && placeDetails.images.length > 0 && (
              <Image
                source={{ uri: placeDetails.images[0].srcset?.[0]?.src || placeDetails.images[0].src }}
                style={styles.detailImage}
                resizeMode="cover"
              />
            )}
            <View style={styles.detailContent}>
              <Text style={styles.detailTitle}>{selectedPlace.title}</Text>
              {placeDetails.summary && (
                <>
                  <Text style={styles.detailExtract}>{placeDetails.summary.extract}</Text>
                  <View style={styles.detailMeta}>
                    <Text style={styles.metaLabel}>Type: </Text>
                    <Text style={styles.metaValue}>{placeDetails.summary.type || 'Place'}</Text>
                  </View>
                </>
              )}
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.mapButton]}
                  onPress={() => openPlaceOnMap(selectedPlace.title)}
                >
                  <Text style={styles.actionButtonText}>📍 View on Map</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.actionButton, styles.wikiButton]}
                  onPress={() => Linking.openURL(`https://en.wikipedia.org/wiki/${selectedPlace.title}`)}
                >
                  <Text style={styles.actionButtonText}>📖 Read More</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      ) : null}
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
    backgroundColor: '#2563eb',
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
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  searchButton: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  loader: {
    marginTop: 40,
  },
  results: {
    padding: 16,
  },
  placeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: '#2563eb',
  },
  placeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  placeDescription: {
    fontSize: 14,
    color: '#666',
  },
  noResults: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
  },
  detailsContainer: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  detailImage: {
    width: '100%',
    height: 200,
  },
  detailContent: {
    padding: 16,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  detailExtract: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  detailMeta: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metaLabel: {
    fontSize: 14,
    color: '#999',
  },
  metaValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  mapButton: {
    backgroundColor: '#16a34a',
  },
  wikiButton: {
    backgroundColor: '#7c3aed',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default ExploreScreen;
