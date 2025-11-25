import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import { theme } from '../theme';
import { TabParamList } from './types';
import Icon from '../components/common/Icon';
import { ICON_NAMES } from '../constants/icons';

// Import screen stacks
import HomeScreen from '../screens/home/HomeScreen';
import WardrobeStackNavigator from './WardrobeStack';
import StylesScreen from '../screens/styles/StylesScreen';
import OutfitsScreen from '../screens/outfits/OutfitsScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: theme.colors.accent.primary,
        tabBarInactiveTintColor: theme.colors.text.tertiary,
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
            <Icon name={ICON_NAMES.NAV_HOME} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="WardrobeTab"
        component={WardrobeStackNavigator}
        options={{
          tabBarLabel: 'Wardrobe',
          tabBarIcon: ({ color, size }) => (
            <Icon name={ICON_NAMES.NAV_WARDROBE} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="StylesTab"
        component={StylesScreen}
        options={{
          tabBarLabel: 'Styles',
          tabBarIcon: ({ color, size }) => (
            <Icon name={ICON_NAMES.NAV_STYLES} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="OutfitsTab"
        component={OutfitsScreen}
        options={{
          tabBarLabel: 'Outfits',
          tabBarIcon: ({ color, size }) => (
            <Icon name={ICON_NAMES.NAV_OUTFITS} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="CalendarTab"
        component={CalendarScreen}
        options={{
          tabBarLabel: 'Calendar',
          tabBarIcon: ({ color, size }) => (
            <Icon name={ICON_NAMES.NAV_CALENDAR} size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Icon name={ICON_NAMES.NAV_PROFILE} size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: theme.spacing.lg,
    left: theme.spacing.screenPadding,
    right: theme.spacing.screenPadding,
    backgroundColor: theme.colors.background.card,
    borderRadius: theme.spacing.radiusLg,
    borderTopWidth: 0,
    ...theme.effects.shadow.medium,
    paddingBottom: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    height: 65,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tabLabel: {
    ...theme.typography.small,
    marginTop: -4,
  },
  tabItem: {
    paddingVertical: theme.spacing.xs,
  },
});

export default TabNavigator;
