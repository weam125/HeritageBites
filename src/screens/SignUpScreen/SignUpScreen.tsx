import React, { useState } from 'react';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { auth } from '../../../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../components/AuthNavigator';
import createSignUpStyles from './styles';
import { useTranslation } from 'react-i18next';
import { useAppTheme  } from '../../context/ThemeContext';
type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
const { theme } = useAppTheme();
const styles = createSignUpStyles(theme);
  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert(t('error'), t('fillAllFields'));
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(t('error'), t('passwordsDoNotMatch'));
      return;
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigation.replace('MainTabs');
    } catch (error: any) {
      console.error('Sign up error:', error);
      Alert.alert(t('error'), error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('signUp')}</Text>

      <CustomInput
        placeholder={t('email')}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        placeholderTextColor="#888"
      />

      <CustomInput
        placeholder={t('password')}
        value={password}
        onChangeText={setPassword}
        isPassword
        placeholderTextColor="#888"
      />

      <CustomInput
        placeholder={t('confirmPassword')}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        isPassword
        placeholderTextColor="#888"
      />

      {loading ? (
        <ActivityIndicator />
      ) : (
        <CustomButton title={t('signUp')} onPress={handleSignUp} />
      )}

      <CustomButton
        title={t('haveAccountSignIn')}
        onPress={() => navigation.navigate('SignIn')}
      />
    </View>
  );
}
