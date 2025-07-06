import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { RouteProp, useRoute } from '@react-navigation/native';
import createRecipeDetailsStyles from './styles';
import { useTranslation } from 'react-i18next';
import { useAppTheme  } from '../../context/ThemeContext';

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  [key: string]: any;
}

type RouteParams = {
  RecipeDetails: {
    idMeal: string;
  };
};

export default function RecipeDetailsScreen() {
  const route = useRoute<RouteProp<RouteParams, 'RecipeDetails'>>();
  const { idMeal } = route.params;
  const { t } = useTranslation();

  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);

const { theme } = useAppTheme();
const styles = createRecipeDetailsStyles(theme);
  useEffect(() => {
    const fetchMealDetails = async () => {
      try {
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`);
        setMeal(response.data.meals[0]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMealDetails();
  }, [idMeal]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5722" />
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.center}>
        <Text>{t('recipeNotFound')}</Text>
      </View>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <Text style={styles.title}>{meal.strMeal}</Text>
      <Text style={styles.subtitle}>{meal.strCategory} | {meal.strArea}</Text>
      <Text style={styles.sectionTitle}>{t('ingredients')}</Text>
      {ingredients.map((item, index) => (
        <Text key={index} style={styles.text}>{item}</Text>
      ))}
      <Text style={styles.sectionTitle}>{t('instructions')}</Text>
      <Text style={styles.text}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}
