import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useTrip } from '../context/TripContext';
import { useNavigation } from '@react-navigation/native';

const CostSummaryScreen = () => {
  const navigation = useNavigation<any>();
  const { tripPlan, getCostBreakdown, clearTrip } = useTrip();
  const breakdown = getCostBreakdown();

  const handleNewTrip = () => {
    Alert.alert(
      'Start New Trip',
      'This will clear your current trip. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Start New', 
          style: 'destructive',
          onPress: () => {
            clearTrip();
            navigation.navigate('BudgetPlanning');
          }
        },
      ]
    );
  };

  if (!tripPlan) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Cost Summary</Text>
          <Text style={styles.subtitle}>Trip cost breakdown</Text>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>💰</Text>
          <Text style={styles.emptyText}>No trip planned yet</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => navigation.navigate('BudgetPlanning')}
          >
            <Text style={styles.startButtonText}>Plan a Trip</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cost Summary</Text>
        <Text style={styles.subtitle}>{tripPlan.destination} - {tripPlan.days} Days</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>Total Estimated Cost</Text>
          <Text style={styles.totalAmount}>₹{breakdown.total.toLocaleString()}</Text>
        </View>
        <View style={styles.budgetComparison}>
          <Text style={styles.budgetLabel}>Budget: ₹{tripPlan.budget.total.toLocaleString()}</Text>
          <Text style={[
            styles.budgetStatus,
            breakdown.total > tripPlan.budget.total ? styles.overBudget : styles.underBudget
          ]}>
            {breakdown.total > tripPlan.budget.total 
              ? `Over by ₹${(breakdown.total - tripPlan.budget.total).toLocaleString()}` 
              : `Under by ₹${(tripPlan.budget.total - breakdown.total).toLocaleString()}`}
          </Text>
        </View>
      </View>

      <View style={styles.breakdownSection}>
        <Text style={styles.sectionTitle}>Cost Breakdown</Text>

        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <Text style={styles.breakdownIcon}>🏨</Text>
            <Text style={styles.breakdownLabel}>Hotels</Text>
          </View>
          <View style={styles.breakdownValues}>
            <Text style={styles.breakdownAmount}>₹{breakdown.hotels.toLocaleString()}</Text>
            <Text style={styles.breakdownPercent}>
              {tripPlan.budget.total > 0 ? Math.round((breakdown.hotels / tripPlan.budget.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progress, styles.hotelProgress, { width: `${Math.min((breakdown.hotels / tripPlan.budget.total) * 100, 100)}%` }]} />
          </View>
        </View>

        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <Text style={styles.breakdownIcon}>🍽️</Text>
            <Text style={styles.breakdownLabel}>Restaurants</Text>
          </View>
          <View style={styles.breakdownValues}>
            <Text style={styles.breakdownAmount}>₹{breakdown.restaurants.toLocaleString()}</Text>
            <Text style={styles.breakdownPercent}>
              {tripPlan.budget.total > 0 ? Math.round((breakdown.restaurants / tripPlan.budget.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progress, styles.foodProgress, { width: `${Math.min((breakdown.restaurants / tripPlan.budget.total) * 100, 100)}%` }]} />
          </View>
        </View>

        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <Text style={styles.breakdownIcon}>🎫</Text>
            <Text style={styles.breakdownLabel}>Visiting Places</Text>
          </View>
          <View style={styles.breakdownValues}>
            <Text style={styles.breakdownAmount}>₹{breakdown.places.toLocaleString()}</Text>
            <Text style={styles.breakdownPercent}>
              {tripPlan.budget.total > 0 ? Math.round((breakdown.places / tripPlan.budget.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progress, styles.placesProgress, { width: `${Math.min((breakdown.places / tripPlan.budget.total) * 100, 100)}%` }]} />
          </View>
        </View>

        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <Text style={styles.breakdownIcon}>🚗</Text>
            <Text style={styles.breakdownLabel}>Transport</Text>
          </View>
          <View style={styles.breakdownValues}>
            <Text style={styles.breakdownAmount}>₹{breakdown.transport.toLocaleString()}</Text>
            <Text style={styles.breakdownPercent}>
              {tripPlan.budget.total > 0 ? Math.round((breakdown.transport / tripPlan.budget.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progress, styles.transportProgress, { width: `${Math.min((breakdown.transport / tripPlan.budget.total) * 100, 100)}%` }]} />
          </View>
        </View>

        <View style={styles.breakdownItem}>
          <View style={styles.breakdownHeader}>
            <Text style={styles.breakdownIcon}>📦</Text>
            <Text style={styles.breakdownLabel}>Miscellaneous</Text>
          </View>
          <View style={styles.breakdownValues}>
            <Text style={styles.breakdownAmount}>₹{breakdown.misc.toLocaleString()}</Text>
            <Text style={styles.breakdownPercent}>
              {tripPlan.budget.total > 0 ? Math.round((breakdown.misc / tripPlan.budget.total) * 100) : 0}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progress, styles.miscProgress, { width: `${Math.min((breakdown.misc / tripPlan.budget.total) * 100, 100)}%` }]} />
          </View>
        </View>
      </View>

      <View style={styles.detailsSection}>
        <Text style={styles.sectionTitle}>Trip Details</Text>
        
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Places to Visit</Text>
          <Text style={styles.detailValue}>{tripPlan.places.length}</Text>
        </View>
        
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Hotels Booked</Text>
          <Text style={styles.detailValue}>{tripPlan.hotels.length}</Text>
        </View>
        
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Restaurants Selected</Text>
          <Text style={styles.detailValue}>{tripPlan.restaurants.length}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.newTripButton} onPress={handleNewTrip}>
          <Text style={styles.newTripButtonText}>Start New Trip</Text>
        </TouchableOpacity>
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
    backgroundColor: '#dc2626',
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
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  summaryCard: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  totalSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  budgetComparison: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 16,
  },
  budgetLabel: {
    fontSize: 14,
    color: '#666',
  },
  budgetStatus: {
    fontSize: 14,
    fontWeight: '600',
  },
  overBudget: {
    color: '#dc2626',
  },
  underBudget: {
    color: '#16a34a',
  },
  breakdownSection: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  breakdownItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  breakdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  breakdownIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  breakdownLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  breakdownValues: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  breakdownAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  breakdownPercent: {
    fontSize: 14,
    color: '#666',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e5e5',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    borderRadius: 4,
  },
  hotelProgress: {
    backgroundColor: '#db2777',
  },
  foodProgress: {
    backgroundColor: '#ea580c',
  },
  placesProgress: {
    backgroundColor: '#7c3aed',
  },
  transportProgress: {
    backgroundColor: '#0891b2',
  },
  miscProgress: {
    backgroundColor: '#6b7280',
  },
  detailsSection: {
    margin: 16,
    marginTop: 0,
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 16,
    color: '#333',
  },
  detailValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  actions: {
    padding: 16,
    paddingTop: 0,
    marginBottom: 40,
  },
  newTripButton: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  newTripButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CostSummaryScreen;
