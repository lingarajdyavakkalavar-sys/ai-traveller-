import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { tripPlan, getCostBreakdown } = useTrip();

  const features = [
    {
      id: '1',
      title: 'Explore Places',
      description: 'Search and discover amazing destinations',
      icon: '🗺️',
      screen: 'Explore',
      color: '#2563eb',
    },
    {
      id: '2',
      title: 'Places to Visit',
      description: 'Add attractions to your itinerary',
      icon: '📍',
      screen: 'Places',
      color: '#7c3aed',
    },
    {
      id: '3',
      title: 'Hotels',
      description: 'Book comfortable stays',
      icon: '🏨',
      screen: 'Hotels',
      color: '#db2777',
    },
    {
      id: '4',
      title: 'Restaurants',
      description: 'Find best dining options',
      icon: '🍽️',
      screen: 'Restaurants',
      color: '#ea580c',
    },
    {
      id: '5',
      title: 'Train Booking',
      description: 'Book trains & track status',
      icon: '🚂',
      screen: 'Trains',
      color: '#16a34a',
    },
    {
      id: '6',
      title: 'Directions',
      description: 'Get directions to places',
      icon: '🧭',
      screen: 'Directions',
      color: '#0891b2',
    },
    {
      id: '7',
      title: 'Translator',
      description: 'Translate to local language',
      icon: '🌐',
      screen: 'Translator',
      color: '#4f46e5',
    },
    {
      id: '8',
      title: 'Cost Summary',
      description: 'View trip cost breakdown',
      icon: '💰',
      screen: 'CostSummary',
      color: '#dc2626',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Traveler</Text>
        <Text style={styles.subtitle}>
          {tripPlan ? `Trip to ${tripPlan.destination}` : 'Plan your adventure'}
        </Text>
      </View>

      {tripPlan && (
        <View style={styles.tripCard}>
          <View style={styles.tripInfo}>
            <Text style={styles.tripDestination}>{tripPlan.destination}</Text>
            <Text style={styles.tripDetails}>
              {tripPlan.days} Days • Budget: ₹{tripPlan.budget.total}
            </Text>
          </View>
          <View style={styles.tripStats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{tripPlan.places.length}</Text>
              <Text style={styles.statLabel}>Places</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{tripPlan.hotels.length}</Text>
              <Text style={styles.statLabel}>Hotels</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{tripPlan.restaurants.length}</Text>
              <Text style={styles.statLabel}>Dining</Text>
            </View>
          </View>
        </View>
      )}

      <View style={styles.featuresGrid}>
        {features.map((feature) => (
          <TouchableOpacity
            key={feature.id}
            style={styles.featureCard}
            onPress={() => navigation.navigate(feature.screen)}
          >
            <View style={[styles.iconContainer, { backgroundColor: feature.color + '20' }]}>
              <Text style={styles.icon}>{feature.icon}</Text>
            </View>
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </TouchableOpacity>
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
    backgroundColor: '#2563eb',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  tripCard: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tripInfo: {
    marginBottom: 12,
  },
  tripDestination: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  tripDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  tripStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  featureCard: {
    width: '50%',
    padding: 8,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 28,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
});

export default HomeScreen;
