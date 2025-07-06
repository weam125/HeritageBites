// import React from 'react';
// import { View, StyleSheet, Alert, } from 'react-native';
// import { RNCamera } from 'react-native-camera';
// import { useNavigation } from '@react-navigation/native';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { AuthStackParamList } from '../../components/AuthNavigator';
// import barcodeIngredientMap from '../../utils/barcodeIngredientMap';
// import { PermissionsAndroid, Platform } from 'react-native';
// import { useEffect } from 'react';
// export default function BarcodeScannerScreen() {
//   const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
// useEffect(() => {
//   const requestCameraPermission = async () => {
//     if (Platform.OS === 'android') {
//       const granted = await PermissionsAndroid.request(
//         PermissionsAndroid.PERMISSIONS.CAMERA,
//         {
//           title: 'Camera Permission',
//           message: 'Heritage Bites needs access to your camera to scan barcodes.',
//           buttonPositive: 'OK',
//           buttonNegative: 'Cancel',
//           buttonNeutral: 'Ask Me Later',
//         },
//       );
//       if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
//         Alert.alert('Permission Denied', 'Camera permission is required to scan barcodes.');
//         navigation.goBack();
//       }
//     }
//   };
//   requestCameraPermission();
// }, []);


//   const handleBarCodeRead = ({ data }: { data: string }) => {
//     const ingredient = barcodeIngredientMap[data];

//     if (ingredient) {
//       Alert.alert('Ingredient Found', `Searching recipes for: ${ingredient}`);
//       navigation.navigate('RecipesScreen', { scannedIngredient: ingredient });
//     } else {
//       Alert.alert('Not Found', 'This barcode is not recognized.');
//       navigation.goBack();
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <RNCamera
//         style={styles.camera}
//         onBarCodeRead={handleBarCodeRead}
//         captureAudio={false}
//         type={RNCamera.Constants.Type.back}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   camera: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//   },
// });
