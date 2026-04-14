import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
  Linking,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { getMockHotels, openBooking, openMakeMyTrip, openAgoda, openGoibibo } from '../services/hotels';

const HotelsScreen = () => {
  const { tripPlan, addHotel, removeHotel } = useTrip();
  const [hotels] = useState(getMockHotels());

  const handleBookHotel = (hotel: any, bookingUrl: string) => {
    Alert.alert(
      'Book Hotel',
      `Open ${bookingUrl.replace('https://www.', '')} to book ${hotel.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL(bookingUrl) },
      ]
    );
  };

  const handleAddToTrip = (hotel: any) => {
    addHotel(hotel);
    Alert.alert('Added', `${hotel.name} added to your trip`);
  };

  const handleRemoveFromTrip = (hotelId: string) => {
    Alert.alert('Remove', 'Remove this hotel from your trip?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeHotel(hotelId) },
    ]);
  };

  const budget = tripPlan?.budget.hotel || 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hotels</Text>
        <Text style={styles.subtitle}>Find and book your stay</Text>
        {tripPlan && (
          <Text style={styles.budgetText}>Budget: ₹{budget}</Text>
        )}
      </View>

      <View style={styles.bookingSites}>
        <Text style={styles.sectionTitle}>Book via External Sites</Text>
        <View style={styles.sitesRow}>
          <TouchableOpacity
            style={[styles.siteButton, styles.bookingButton]}
            onPress={() => openBooking(tripPlan?.destination)}
          >
            <Text style={styles.siteButtonText}>Booking.com</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.siteButton, styles.mmtButton]}
            onPress={() => openMakeMyTrip(tripPlan?.destination)}
          >
            <Text style={styles.siteButtonText}>MakeMyTrip</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.sitesRow}>
          <TouchableOpacity
            style={[styles.siteButton, styles.agodaButton]}
            onPress={() => openAgoda(tripPlan?.destination)}
          >
            <Text style={styles.siteButtonText}>Agoda</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.siteButton, styles.goibiboButton]}
            onPress={() => openGoibibo(tripPlan?.destination)}
          >
            <Text style={styles.siteButtonText}>Goibibo</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.suggestions}>
        <Text style={styles.sectionTitle}>Suggested Hotels</Text>
        {hotels.map((hotel) => (
          <View key={hotel.id} style={styles.hotelCard}>
            <Image source={{ uri: hotel.imageUrl }} style={styles.hotelImage} />
            <View style={styles.hotelInfo}>
              <Text style={styles.hotelName}>{hotel.name}</Text>
              <Text style={styles.hotelAddress}>{hotel.address}</Text>
              <View style={styles.hotelDetails}>
                <Text style={styles.hotelPrice}>₹{hotel.pricePerNight}/night</Text>
                <Text style={styles.hotelRating}>★ {hotel.rating}</Text>
              </View>
              <View style={styles.hotelActions}>
                <TouchableOpacity
                  style={styles.bookButton}
                  onPress={() => handleBookHotel(hotel, hotel.bookingUrl)}
                >
                  <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => handleAddToTrip(hotel)}
                >
                  <Text style={styles.addButtonText}>+ Add to Trip</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      {tripPlan && tripPlan.hotels.length > 0 && (
        <View style={styles.selectedHotels}>
          <Text style={styles.sectionTitle}>Selected Hotels</Text>
          {tripPlan.hotels.map((hotel) => (
            <View key={hotel.id} style={styles.selectedCard}>
              <View style={styles.selectedInfo}>
                <Text style={styles.selectedName}>{hotel.name}</Text>
                <Text style={styles.selectedPrice}>₹{hotel.pricePerNight}/night × {tripPlan.days} nights = ₹{hotel.pricePerNight * tripPlan.days}</Text>
              </View>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemoveFromTrip(hotel.id)}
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
    backgroundColor: '#db2777',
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
  bookingSites: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  sitesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  siteButton: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  bookingButton: {
    backgroundColor: '#003580',
  },
  mmtButton: {
    backgroundColor: '#ff4f00',
  },
  agodaButton: {
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  goibiboButton: {
    backgroundColor: '#ff6130',
  },
  siteButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  suggestions: {
    padding: 16,
    paddingTop: 0,
  },
  hotelCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  hotelImage: {
    width: '100%',
    height: 150,
  },
  hotelInfo: {
    padding: 16,
  },
  hotelName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  hotelAddress: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  hotelDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  hotelPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#db2777',
  },
  hotelRating: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f59e0b',
  },
  hotelActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  bookButton: {
    flex: 1,
    backgroundColor: '#db2777',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  addButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  selectedHotels: {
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

export default HotelsScreen;
