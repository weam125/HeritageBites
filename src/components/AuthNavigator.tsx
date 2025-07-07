import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import SignInScreen from '../screens/SignInScreen/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen/SignUpScreen';
import RecipeDetailsScreen from '../screens/RecipeDetailsScreen/RecipeDetailsScreen';
import MyRecipesScreen from '../screens/MyRecipesScreen/MyRecipesScreen';
// import BarcodeScannerScreen from '../screens/BarcodeScanner/BarcodeScannerScreen';
import RecipesScreen from '../screens/RecipesScreen/RecipesScreen';
export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  MainTabs: undefined;
  RecipeDetailsScreen: { idMeal: string };
  MyRecipesScreen: undefined;
  // BarcodeScannerScreen:undefined;
  RecipesScreen: { scannedIngredient?: string }; //
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
  return (
    <Stack.Navigator initialRouteName="SignIn">
      <Stack.Screen
        name="SignIn"
        component={SignInScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUpScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RecipesScreen"
        component={RecipesScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="RecipeDetailsScreen"
        component={RecipeDetailsScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="MyRecipesScreen"
        component={MyRecipesScreen}
        options={{ headerShown: true }}
      />
      {/* <Stack.Screen
        name="BarcodeScannerScreen"
        component={BarcodeScannerScreen}
        options={{ headerShown: true }}
      /> */}
      <Stack.Screen
        name="MainTabs"
        component={BottomTabs}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
