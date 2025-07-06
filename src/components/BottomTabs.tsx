import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RecipesScreen from '../screens/RecipesScreen/RecipesScreen';
import SavedScreen from '../screens/SavedRecipeScreen/SavedScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import MyRecipesScreen from '../screens/MyRecipesScreen/MyRecipesScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import HeaderIcons from './HeaderIcons';
import { useAppTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { t } = useTranslation();
  const { mode } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () => <HeaderIcons />,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = '';

          if (route.name === 'Recipes') {
            iconName = focused ? 'restaurant' : 'restaurant-outline';
          } else if (route.name === 'Saved') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'My Recipes') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF5722',
        tabBarInactiveTintColor: mode === 'dark' ? '#aaa' : '#555',
      })}
    >
      <Tab.Screen
        name="Recipes"
        component={RecipesScreen}
        options={{ title: t('recipes') }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{ title: t('saved') }}
      />
      <Tab.Screen
        name="My Recipes"
        component={MyRecipesScreen}
        options={{ title: t('myRecipes') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: t('profile') }}
      />
    </Tab.Navigator>
  );
}
