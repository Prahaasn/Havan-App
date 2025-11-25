import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WardrobeStackParamList } from './types';
import { theme } from '../theme';

// Import screens
import WardrobeScreen from '../screens/wardrobe/WardrobeScreen';
import AddItemScreen from '../screens/wardrobe/AddItemScreen';
import ItemDetailScreen from '../screens/wardrobe/ItemDetailScreen';
import CameraScreen from '../screens/camera/CameraScreen';

const Stack = createNativeStackNavigator<WardrobeStackParamList>();

const WardrobeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: theme.colors.background.primary,
        },
      }}
    >
      <Stack.Screen
        name="Wardrobe"
        component={WardrobeScreen}
      />
      <Stack.Screen
        name="AddItem"
        component={AddItemScreen}
        options={{
          headerShown: true,
          headerTitle: 'Add Item',
          headerStyle: {
            backgroundColor: theme.colors.background.primary,
          },
          headerTintColor: theme.colors.text.primary,
          headerTitleStyle: {
            ...theme.typography.headline,
          },
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="ItemDetail"
        component={ItemDetailScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        options={{
          headerShown: false,
          presentation: 'fullScreenModal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack.Navigator>
  );
};

export default WardrobeStackNavigator;
