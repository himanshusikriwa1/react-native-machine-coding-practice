import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import ProductDetailsSolution from '../interview/solutions/product-listing/ProductDetailsSolution';
import ProductDetailsStarter from '../interview/starter/ProductDetailsStarter';
import DashboardScreen from '../screens/DashboardScreen';
import ExerciseBriefScreen from '../screens/ExerciseBriefScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SolutionScreen from '../screens/SolutionScreen';
import WorkspaceScreen from '../screens/WorkspaceScreen';
import { theme } from '../theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.onSurface,
    border: theme.colors.outline,
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShadowVisible: false, headerBackButtonDisplayMode: 'minimal' }}>
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'RN Machine Coding Practice' }} />
        <Stack.Screen name="ExerciseBrief" component={ExerciseBriefScreen} options={{ title: 'Brief' }} />
        <Stack.Screen name="Workspace" component={WorkspaceScreen} options={{ title: 'Workspace' }} />
        <Stack.Screen name="Solution" component={SolutionScreen} options={{ title: 'Solution' }} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsSolution} options={{ title: 'Product Details' }} />
        <Stack.Screen
          name="StarterProductDetails"
          component={ProductDetailsStarter}
          options={{ title: 'Product Details (yours)' }}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
