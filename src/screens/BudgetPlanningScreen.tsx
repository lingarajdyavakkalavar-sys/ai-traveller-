import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { useNavigation } from '@react-navigation/native';

const BudgetPlanningScreen = () => {
  const navigation = useNavigation<any>();
  const { setTripPlan, tripPlan } = useTrip();
  
  const [destination, setDestination] = useState(tripPlan?.destination || '');
  const [days, setDays] = useState(tripPlan?.days?.toString() || '3');
  const [totalBudget, setTotalBudget] = useState(tripPlan?.budget.total?.toString() || '10000');

  const handleSubmit = () => {
    if (!destination.trim()) {
      Alert.alert('Error', 'Please enter a destination');
      return;
    }

    const numDays = parseInt(days) || 3;
    const budget = parseInt(totalBudget) || 10000;
    const dailyBudget = budget / numDays;

    const newPlan = {
      id: Date.now().toString(),
      destination: destination.trim(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + numDays * 24 * 60 * 60 * 1000).toISOString(),
      days: numDays,
      budget: {
        total: budget,
        hotel: Math.floor(budget * 0.4),
        food: Math.floor(budget * 0.25),
        transport: Math.floor(budget * 0.2),
        misc: Math.floor(budget * 0.15),
      },
      places: [],
      hotels: [],
      restaurants: [],
    };

    setTripPlan(newPlan);
    navigation.navigate('MainTabs');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>AI Traveler</Text>
          <Text style={styles.subtitle}>Plan your perfect trip</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Destination</Text>
            <TextInput
              style={styles.input}
              value={destination}
              onChangeText={setDestination}
              placeholder="Enter destination city"
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Number of Days</Text>
            <TextInput
              style={styles.input}
              value={days}
              onChangeText={setDays}
              placeholder="Enter number of days"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Total Budget (₹)</Text>
            <TextInput
              style={styles.input}
              value={totalBudget}
              onChangeText={setTotalBudget}
              placeholder="Enter your budget"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>

          {totalBudget && days && (
            <View style={styles.budgetBreakdown}>
              <Text style={styles.breakdownTitle}>Budget Breakdown</Text>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Hotels (40%):</Text>
                <Text style={styles.breakdownValue}>₹{Math.floor(parseInt(totalBudget || '0') * 0.4)}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Food (25%):</Text>
                <Text style={styles.breakdownValue}>₹{Math.floor(parseInt(totalBudget || '0') * 0.25)}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Transport (20%):</Text>
                <Text style={styles.breakdownValue}>₹{Math.floor(parseInt(totalBudget || '0') * 0.2)}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Misc (15%):</Text>
                <Text style={styles.breakdownValue}>₹{Math.floor(parseInt(totalBudget || '0') * 0.15)}</Text>
              </View>
              <View style={[styles.breakdownRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Daily Budget:</Text>
                <Text style={styles.totalValue}>₹{Math.floor(parseInt(totalBudget || '0') / parseInt(days || '1'))}/day</Text>
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Start Planning</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    color: '#333',
  },
  budgetBreakdown: {
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#666',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 8,
    marginTop: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default BudgetPlanningScreen;
