import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, Image, Alert, ActivityIndicator, Modal } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { collection, addDoc, getDocs, query, where, deleteDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, db, storage } from '../../../firebaseConfig';
import uuid from 'react-native-uuid';

import CustomButton from '../../components/CustomButton';
import { useTranslation } from 'react-i18next';
import { useAppTheme  } from '../../context/ThemeContext';
import createMyRecipesStyles from './styles';
interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export default function MyRecipesScreen() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const { t } = useTranslation();
 const { theme } = useAppTheme();
  const styles = createMyRecipesStyles(theme);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setImageUri(null);
  };

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const userId = auth.currentUser?.uid;
      const q = query(collection(db, 'recipes'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      const fetchedRecipes: Recipe[] = [];
      querySnapshot.forEach((docSnap) => {
        fetchedRecipes.push({ id: docSnap.id, ...docSnap.data() } as Recipe);
      });
      setRecipes(fetchedRecipes);
    } catch (error) {
      console.error('Error fetching recipes:', error);
      Alert.alert(t('error'), t('failedToFetchRecipes'));
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecipe = async () => {
    if (!title || !description || !imageUri) {
      Alert.alert(t('validation'), t('fillAllFieldsSelectImage'));
      return;
    }
    setLoading(true);
    try {
      const userId = auth.currentUser?.uid;
      const imageId = uuid.v4().toString();
      const imageRef = ref(storage, `recipes/${userId}/${imageId}.jpg`);
      const response = await fetch(imageUri);
      const blob = await response.blob();
      await uploadBytes(imageRef, blob);
      const downloadURL = await getDownloadURL(imageRef);

      await addDoc(collection(db, 'recipes'), {
        userId,
        title,
        description,
        imageUrl: downloadURL,
        createdAt: new Date(),
      });

      Alert.alert(t('success'), t('recipeAdded'));
      resetForm();
      setModalVisible(false);
      fetchRecipes();
    } catch (error) {
      console.error('Error adding recipe:', error);
      Alert.alert(t('error'), t('failedToAddRecipe'));
    } finally {
      setLoading(false);
    }
  };

  const handlePickImage = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.7 }, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const selectedAsset = response.assets[0];
        console.log('Selected image URI:', selectedAsset.uri);
        setImageUri(selectedAsset.uri || null);
      }
    });
  };

  const handleDeleteRecipe = async (recipeId: string, imageUrl: string) => {
    Alert.alert(
      t('deleteRecipe'),
      t('confirmDeleteRecipe'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('delete'),
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await deleteDoc(doc(db, 'recipes', recipeId));

              const decodedUrl = decodeURIComponent(imageUrl);
              const pathStart = decodedUrl.indexOf('/o/') + 3;
              const pathEnd = decodedUrl.indexOf('?');
              const fullPath = decodedUrl.substring(pathStart, pathEnd);

              const imageRef = ref(storage, fullPath);
              await deleteObject(imageRef);

              Alert.alert(t('deleted'), t('recipeDeleted'));
              fetchRecipes();
            } catch (error) {
              console.error('Error deleting recipe:', error);
              Alert.alert(t('error'), t('failedToDeleteRecipe'));
            } finally {
              setLoading(false);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <CustomButton title={t('addRecipe')} onPress={() => setModalVisible(true)} />

      {loading ? (
        <ActivityIndicator size="large" color="#FF5722" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.imageUrl }} style={styles.image} />
              <View style={styles.infoContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <CustomButton
                  title={t('deleteRecipe')}
                  onPress={() => handleDeleteRecipe(item.id, item.imageUrl)}
                  style={{ right: 10 }}
                />
              </View>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          )}
        />
      )}

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>{t('addRecipe')}</Text>
          <TextInput
            placeholder={t('title')}
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            placeholderTextColor="#888"
          />
          <TextInput
            placeholder={t('description')}
            value={description}
            onChangeText={setDescription}
            style={[styles.inputdesc, { height: 120, textAlignVertical: 'top' }]}
            placeholderTextColor="#888"
            multiline
            numberOfLines={6}
          />
          {imageUri && (
            <Image
              source={{ uri: imageUri }}
              style={{ width: 200, height: 200, alignSelf: 'center', marginVertical: 12 }}
              resizeMode="cover"
            />
          )}
          <CustomButton title={t('addImage')} onPress={handlePickImage} />
          <View style={styles.modalButtons}>
            <CustomButton title={t('cancel')} onPress={() => { resetForm(); setModalVisible(false); }} />
            <CustomButton title={t('addRecipe')} onPress={handleAddRecipe} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
