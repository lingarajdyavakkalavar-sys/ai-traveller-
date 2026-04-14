import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import PlacesScreen from '../screens/PlacesScreen';
import HotelsScreen from '../screens/HotelsScreen';
import RestaurantsScreen from '../screens/RestaurantsScreen';
import TrainsScreen from '../screens/TrainsScreen';
import DirectionsScreen from '../screens/DirectionsScreen';
import TranslatorScreen from '../screens/TranslatorScreen';
import CostSummaryScreen from '../screens/CostSummaryScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ icon, focused }: { icon: string; focused: boolean }) => (
  <View style={[styles.tabIcon, focused && styles.tabIconFocused]}>
    <Text style={styles.tabIconText}>{icon}</Text>
  </View>
);

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: styles.tabLabel,
        tabBarAllowFontScaling: false,
        tabBarShowIcon: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          tabBarLabel: 'Explore',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🔍" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Places"
        component={PlacesScreen}
        options={{
          tabBarLabel: 'Places',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="📍" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Hotels"
        component={HotelsScreen}
        options={{
          tabBarLabel: 'Hotels',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🏨" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Restaurants"
        component={RestaurantsScreen}
        options={{
          tabBarLabel: 'Food',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🍽️" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Trains"
        component={TrainsScreen}
        options={{
          tabBarLabel: 'Trains',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🚂" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Directions"
        component={DirectionsScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🧭" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Translator"
        component={TranslatorScreen}
        options={{
          tabBarLabel: 'Translate',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="🌐" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="CostSummary"
        component={CostSummaryScreen}
        options={{
          tabBarLabel: 'Cost',
          tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon icon="💰" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingTop: 8,
    paddingBottom: 8,
    height: 65,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  tabIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconFocused: {
    backgroundColor: '#e0e7ff',
  },
  tabIconText: {
    fontSize: 18,
  },
});

export default MainTabs;
