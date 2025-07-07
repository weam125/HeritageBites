import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert, ActivityIndicator } from 'react-native';
import { auth, db } from '../../../firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';
import createProfileStyles from './styles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../../components/AuthNavigator';
import { useTranslation } from 'react-i18next';
import { useAppTheme  } from '../../context/ThemeContext';
import { sendPasswordResetEmail } from 'firebase/auth';

export default function ProfileScreen() {
  const [email, setEmail] = useState<string | null>(null);
  const [savedCount, setSavedCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { t } = useTranslation();
   const { theme } = useAppTheme();
const styles = createProfileStyles(theme);


  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          console.log('No user logged in, skipping fetch.');
          setLoading(false);
          return;
        }

        setEmail(user.email);

        const q = query(collection(db, 'savedRecipes'), where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        setSavedCount(querySnapshot.size);
      } catch (error) {
        console.error('Error fetching profile data:', error);
        Alert.alert(t('error'), t('failedToLoadProfile'));
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);
  const handleChangePassword = async () => {
  const user = auth.currentUser;
  if (!user || !user.email) {
    Alert.alert(t('error'), t('noUserLoggedIn'));
    return;
  }

  try {
    await sendPasswordResetEmail(auth, user.email);

    Alert.alert(
      t('passwordReset'),
      t('passwordResetEmailSent', { email: user.email })
    );
  } catch (error) {
    console.error('Password reset error:', error);
    Alert.alert(t('error'), t('passwordResetFailed'));
  }
};


  const handleLogout = async () => {
    try {
      await auth.signOut();
      Alert.alert(t('loggedOut'), t('logoutSuccess'));
      navigation.replace('SignIn');
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert(t('error'), t('logoutFailed'));
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF5722" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.modalTitle}>👤{t('profile')}</Text>
      <Text style={styles.title}>{t('email')}</Text>
      <Text style={styles.category}>{email ?? t('notAvailable')}</Text>

      <Text style={[styles.title, { marginTop: 16 }]}>{t('savedRecipes')}</Text>
      <Text style={styles.category}>{savedCount !== null ? savedCount : t('loading')}</Text>

      <View style={{ marginTop: 24 }}>
  <Button title={t('changePassword')} onPress={handleChangePassword} color="#FF9800" />
  <View style={{ height: 12 }} />
  <Button title={t('logout')} onPress={handleLogout} color="#FF5722" />
</View>

    </View>
  );
}
