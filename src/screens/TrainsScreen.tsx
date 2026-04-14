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
import { openTrainBooking, openTrainSearch, getMockTrainData, getMockTrainStatus } from '../services/train';

const TrainsScreen = () => {
  const { tripPlan } = useTrip();
  const [trainNo, setTrainNo] = useState('');
  const [trainStatus, setTrainStatus] = useState<any>(null);
  const [trains] = useState(getMockTrainData());
  const [fromCity, setFromCity] = useState(tripPlan?.destination || '');
  const [toCity, setToCity] = useState('');

  const handleTrackTrain = () => {
    if (!trainNo.trim()) {
      Alert.alert('Error', 'Please enter a train number');
      return;
    }
    const status = getMockTrainStatus(trainNo);
    setTrainStatus(status);
  };

  const handleOpenBooking = () => {
    Alert.alert(
      'Book Train Tickets',
      'Open Confirmtkt website to search and book trains?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => openTrainBooking() },
      ]
    );
  };

  const handleOpenIRCTC = () => {
    Alert.alert(
      'Open IRCTC',
      'Open IRCTC website for train booking?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open', onPress: () => Linking.openURL('https://www.irctc.co.in') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Train Booking</Text>
        <Text style={styles.subtitle}>Book tickets & track trains</Text>
      </View>

      <View style={styles.bookingSection}>
        <Text style={styles.sectionTitle}>Book Tickets</Text>
        <TouchableOpacity style={styles.bookingButton} onPress={handleOpenBooking}>
          <Text style={styles.bookingButtonText}>🚂 Confirmtkt</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.irctcButton} onPress={handleOpenIRCTC}>
          <Text style={styles.irctcButtonText}>🏛️ IRCTC</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statusSection}>
        <Text style={styles.sectionTitle}>Track Your Train</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={trainNo}
            onChangeText={setTrainNo}
            placeholder="Enter train number (e.g., 12001)"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
          <TouchableOpacity style={styles.trackButton} onPress={handleTrackTrain}>
            <Text style={styles.trackButtonText}>Track</Text>
          </TouchableOpacity>
        </View>

        {trainStatus && (
          <View style={styles.statusCard}>
            <Text style={styles.trainNo}>Train {trainStatus.trainNo}</Text>
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Status:</Text>
              <Text style={[
                styles.statusValue,
                trainStatus.status === 'On Time' && styles.onTime,
                trainStatus.status === 'Delayed' && styles.delayed,
              ]}>
                {trainStatus.status}
                {trainStatus.delayMinutes > 0 && ` (+${trainStatus.delayMinutes} min)`}
              </Text>
            </View>
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Current Station:</Text>
              <Text style={styles.statusValue}>{trainStatus.currentStation}</Text>
            </View>
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Scheduled Arrival:</Text>
              <Text style={styles.statusValue}>{trainStatus.scheduledArrival}</Text>
            </View>
            <View style={styles.statusRow}>
              <Text style={styles.statusLabel}>Actual Arrival:</Text>
              <Text style={styles.statusValue}>{trainStatus.actualArrival}</Text>
            </View>
            <Text style={styles.lastUpdated}>Last updated: {trainStatus.lastUpdated}</Text>
          </View>
        )}
      </View>

      <View style={styles.suggestionsSection}>
        <Text style={styles.sectionTitle}>Available Trains</Text>
        {trains.map((train) => (
          <View key={train.trainNo} style={styles.trainCard}>
            <View style={styles.trainHeader}>
              <Text style={styles.trainName}>{train.name}</Text>
              <Text style={styles.trainNumber}>{train.trainNo}</Text>
            </View>
            <View style={styles.trainRoute}>
              <View style={styles.routePoint}>
                <Text style={styles.routeTime}>{train.departureTime}</Text>
                <Text style={styles.routeCity}>{train.from}</Text>
              </View>
              <View style={styles.routeLine}>
                <Text style={styles.routeArrow}>➜</Text>
              </View>
              <View style={styles.routePoint}>
                <Text style={styles.routeTime}>{train.arrivalTime}</Text>
                <Text style={styles.routeCity}>{train.to}</Text>
              </View>
            </View>
            <View style={styles.trainFooter}>
              <Text style={styles.trainFare}>₹{train.fare}</Text>
              <Text style={[
                styles.trainStatus,
                train.status === 'On Time' ? styles.onTime : styles.delayed
              ]}>
                {train.status}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.bookTrainButton}
              onPress={() => openTrainBooking()}
            >
              <Text style={styles.bookTrainButtonText}>Book Now</Text>
            </TouchableOpacity>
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
    backgroundColor: '#16a34a',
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
  bookingSection: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  bookingButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  bookingButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  irctcButton: {
    backgroundColor: '#ff6b00',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  irctcButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  statusSection: {
    margin: 16,
    marginTop: 0,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  trackButton: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  trackButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  statusCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  trainNo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  onTime: {
    color: '#16a34a',
  },
  delayed: {
    color: '#dc2626',
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  suggestionsSection: {
    padding: 16,
    paddingTop: 0,
  },
  trainCard: {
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
  trainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  trainName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  trainNumber: {
    fontSize: 14,
    color: '#666',
  },
  trainRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  routePoint: {
    alignItems: 'center',
  },
  routeTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  routeCity: {
    fontSize: 12,
    color: '#666',
  },
  routeLine: {
    flex: 1,
    alignItems: 'center',
  },
  routeArrow: {
    fontSize: 20,
    color: '#999',
  },
  trainFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  trainFare: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#16a34a',
  },
  trainStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  bookTrainButton: {
    backgroundColor: '#16a34a',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  bookTrainButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default TrainsScreen;
