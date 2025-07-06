import React, { useState } from 'react';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { auth } from '../../../firebaseConfig';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../components/AuthNavigator';
import styles from './styles';
import { useTranslation } from 'react-i18next';
import createSignInStyles from './styles';
import { useAppTheme  } from '../../context/ThemeContext';
type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

export default function SignInScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
const { theme } = useAppTheme();
const styles = createSignInStyles(theme);
  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert(t('error'), t('enterEmailPassword'));
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace('MainTabs');
    } catch (error: any) {
      console.error('Sign in error:', error);
      Alert.alert(t('error'), error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert(t('forgotPassword'), t('enterEmailForReset'));
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(t('emailSent'), t('passwordResetSent'));
    } catch (error: any) {
      console.error('Reset email error:', error);
      Alert.alert(t('error'), error.message || t('resetFailed'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('signIn')}</Text>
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

      {loading ? (
        <ActivityIndicator />
      ) : (
        <>
          <CustomButton title={t('signIn')} onPress={handleSignIn} />
          <CustomButton title={t('forgotPasswordQuestion')} onPress={handleForgotPassword} />
          <CustomButton
            title={t('noAccountSignUp')}
            onPress={() => navigation.navigate('SignUp')}
          />
        </>
      )}
    </View>
  );
}
