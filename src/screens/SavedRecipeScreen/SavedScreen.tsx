import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { collection, query, where, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../../../firebaseConfig';
import createSavedStyles from './styles';
import { useTranslation } from 'react-i18next';
import { useAppTheme  } from '../../context/ThemeContext';
interface SavedRecipe {
  id: string;
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
}

export default function SavedScreen() {
  const { t } = useTranslation();
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme } = useAppTheme();
const styles = createSavedStyles(theme);

  useEffect(() => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      Alert.alert(t('authRequiredTitle'), t('viewSavedAuthMessage'));
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'savedRecipes'), where('userId', '==', userId));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const recipes: SavedRecipe[] = [];
        snapshot.forEach((docSnap) => {
          recipes.push({ id: docSnap.id, ...docSnap.data() } as SavedRecipe);
        });
        setSavedRecipes(recipes);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching saved recipes:', error);
        Alert.alert(t('error'), t('fetchSavedError'));
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleRemoveRecipe = async (recipeId: string) => {
    try {
      await deleteDoc(doc(db, 'savedRecipes', recipeId));
      Alert.alert(t('removed'), t('recipeRemoved'));
      // onSnapshot auto-refreshes
    } catch (error) {
      console.error('Error removing recipe:', error);
      Alert.alert(t('error'), t('removeRecipeError'));
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5722" />
      </View>
    );
  }

  if (savedRecipes.length === 0) {
    return (
      <View style={styles.center}>
        <Text>{t('noSavedRecipes')}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={savedRecipes}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.strMealThumb }} style={styles.image} />
          <View style={styles.infoContainer}>
            <Text style={styles.title}>{item.strMeal}</Text>
            <Text style={styles.category}>{item.strCategory}</Text>
          </View>
          <TouchableOpacity
            onPress={() => handleRemoveRecipe(item.id)}
            style={{
              backgroundColor: '#FF5722',
              padding: 8,
              borderRadius: 8,
              marginTop: 8,
              alignSelf: 'center',
              width: '80%',
            }}
          >
            <Text style={{ color: '#fff', textAlign: 'center' }}>{t('remove')}</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}
