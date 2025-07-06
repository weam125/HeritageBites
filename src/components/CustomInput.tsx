import React, { useState } from 'react';
import { TextInput, StyleSheet, TextInputProps, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface CustomInputProps extends TextInputProps {
  isPassword?: boolean; // ✅ add this prop to enable show/hide toggle
}

export default function CustomInput(props: CustomInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholderTextColor={props.placeholderTextColor || '#888'}
        secureTextEntry={props.isPassword && !isPasswordVisible}
        {...props}
      />
      {props.isPassword && (
        <TouchableOpacity onPress={togglePasswordVisibility} style={styles.iconContainer}>
          <Icon
            name={isPasswordVisible ? 'eye' : 'eye-off'}
            size={22}
            color="#888"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    paddingRight: 40, // space for icon
    width: '100%',
    color: '#000',
  },
  iconContainer: {
    position: 'absolute',
    right: 12,
    top: '35%',
  },
});
