import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, OnboardingStackParamList } from './types';
import { useAuthStore } from '../store';
import { getCurrentUser } from '../services/supabase';
import TabNavigator from './TabNavigator';
import {
  WelcomeScreen,
  StyleSelectionScreen,
  SignUpScreen,
} from '../screens/onboarding';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();

// Simplified onboarding: Welcome → Styles → SignUp (3 screens only)
const OnboardingNavigator = () => {
  return (
    <OnboardingStack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <OnboardingStack.Screen name="Welcome" component={WelcomeScreen} />
      <OnboardingStack.Screen name="StyleSelection" component={StyleSelectionScreen} />
      <OnboardingStack.Screen name="SignUp" component={SignUpScreen} />
    </OnboardingStack.Navigator>
  );
};

const RootNavigator = () => {
  const { isLoggedIn, setUser, setToken, setLoading } = useAuthStore();

  useEffect(() => {
    // Check for existing session on mount
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const { user, error } = await getCurrentUser();
      if (user && !error) {
        setUser(user as any);
      }
    } catch (error) {
      console.log('Session check error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <NavigationContainer>
      <RootStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {!isLoggedIn ? (
          <RootStack.Screen name="Onboarding" component={OnboardingNavigator} />
        ) : (
          <RootStack.Screen name="Main" component={TabNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
