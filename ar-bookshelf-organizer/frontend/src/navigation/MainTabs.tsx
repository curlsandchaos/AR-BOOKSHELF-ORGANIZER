import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import ARScanScreen from '../screens/ARScanScreen';
import LibraryScreen from '../screens/LibraryScreen';
import WishlistScreen from '../screens/WishlistScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TAB_ICON: Record<string, string> = {
  Scan:     'scan-outline',
  Library:  'library-outline',
  Wishlist: 'heart-outline',
  Profile:  'person-outline',
};

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0d0d0d',
          borderTopColor: '#1a1a2e',
        },
        tabBarActiveTintColor: '#00e5ff',
        tabBarInactiveTintColor: '#555',
        tabBarIcon: ({ color, size }) => (
          <Icon name={TAB_ICON[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Scan"     component={ARScanScreen} />
      <Tab.Screen name="Library"  component={LibraryScreen} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Profile"  component={ProfileScreen} />
    </Tab.Navigator>
  );
}
