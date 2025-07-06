import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, TouchableOpacity, Alert, TextInput } from 'react-native';
import axios from 'axios';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../components/AuthNavigator';
import { collection, addDoc, getDocs, query, where, serverTimestamp, deleteDoc, doc } from 'firebase/firestore';
import { auth, db } from '../../../firebaseConfig';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppTheme  } from '../../context/ThemeContext';
import CustomButton from '../../components/CustomButton';
import { useTranslation } from 'react-i18next';
import createRecipesStyles from './styles';
interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
}

export default function RecipesScreen() {
  const { t } = useTranslation();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
const { theme } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const route = useRoute<RouteProp<AuthStackParamList, 'RecipesScreen'>>();
  const scannedIngredient = route.params?.scannedIngredient;
const styles = createRecipesStyles(theme);
  const filteredMeals = meals.filter(
    (meal) =>
      meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meal.strCategory.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      try {
        let url = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

        if (scannedIngredient) {
          url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(scannedIngredient)}`;
        }

        const response = await axios.get(url);
        setMeals(response.data.meals || []);
      } catch (err) {
        console.error(err);
        setError(t('fetchRecipesError'));
      } finally {
        setLoading(false);
      }
    };

    const fetchSavedRecipes = async () => {
      const userId = auth.currentUser?.uid;
      if (!userId) return;

      const q = query(collection(db, 'savedRecipes'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      const ids: string[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data() as { idMeal: string };
        ids.push(data.idMeal);
      });
      setSavedIds(ids);
    };

    fetchRecipes();
    fetchSavedRecipes();
  }, []);

  const toggleSaveRecipe = async (item: Meal) => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      Alert.alert(t('authRequiredTitle'), t('authRequiredMessage'));
      return;
    }

    try {
      if (savedIds.includes(item.idMeal)) {
        const q = query(
          collection(db, 'savedRecipes'),
          where('userId', '==', userId),
          where('idMeal', '==', item.idMeal)
        );
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach(async (docSnap) => {
          await deleteDoc(doc(db, 'savedRecipes', docSnap.id));
        });
        setSavedIds((prev) => prev.filter((id) => id !== item.idMeal));
      } else {
        await addDoc(collection(db, 'savedRecipes'), {
          userId,
          idMeal: item.idMeal,
          strMeal: item.strMeal,
          strMealThumb: item.strMealThumb,
          strCategory: item.strCategory,
          createdAt: serverTimestamp(),
        });
        setSavedIds((prev) => [...prev, item.idMeal]);
      }
    } catch (error) {
      console.error('Error toggling recipe:', error);
      Alert.alert(t('error'), t('updateFavoritesError'));
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5722" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <>
      <TextInput
        placeholder={t('searchPlaceholder')}
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchInput}
        placeholderTextColor="#888"
      />
      <FlatList
        data={filteredMeals}
        keyExtractor={(item) => item.idMeal}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.strMealThumb }} style={styles.image} />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 8,
                marginTop: 8,
              }}
            >
              <Text style={styles.title}>{item.strMeal}</Text>
              <TouchableOpacity
                onPress={() => toggleSaveRecipe(item)}
                style={{
                  borderRadius: 20,
                  padding: 6,
                  backgroundColor: 'rgba(0,0,0,0.4)',
                  top: 20,
                  right: 10,
                }}
              >
                <Icon
                  name={savedIds.includes(item.idMeal) ? 'heart' : 'heart-outline'}
                  size={24}
                  color={savedIds.includes(item.idMeal) ? '#FF5722' : '#fff'}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.category}>{item.strCategory}</Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 8,
                paddingHorizontal: 8,
              }}
            >
              <CustomButton
                title={t('viewDetails')}
                onPress={() => navigation.navigate('RecipeDetailsScreen', { idMeal: item.idMeal })}
                style={{ width: '100%', alignSelf:"center" }}
              />
                {/* <CustomButton
                title="Scan Barcode"
                onPress={() => navigation.navigate('BarcodeScannerScreen')}
                style={{width: '45%',left:10}} /> */}
            </View>
          </View>
        )}
      />
    </>
  );
}
