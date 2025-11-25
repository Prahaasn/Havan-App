import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import { theme } from '../theme';
import { TabParamList } from './types';
import Icon from '../components/common/Icon';

// Import screen stacks - only 4 tabs now
import HomeScreen from '../screens/home/HomeScreen';
import WardrobeStackNavigator from './WardrobeStack';
import OutfitsScreen from '../screens/outfits/OutfitsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="WardrobeTab"
        component={WardrobeStackNavigator}
        options={{
          tabBarLabel: 'Wardrobe',
          tabBarIcon: ({ color, size }) => (
            <Icon name="shirt-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="OutfitsTab"
        component={OutfitsScreen}
        options={{
          tabBarLabel: 'Outfits',
          tabBarIcon: ({ color, size }) => (
            <Icon name="sparkles-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Icon name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Clean iOS-style tab bar
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: 4,
    paddingTop: 8,
    height: 85,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  tabItem: {
    paddingTop: 4,
  },
});

export default TabNavigator;
