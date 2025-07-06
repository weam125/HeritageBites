import { StyleSheet } from "react-native";
import { ThemeType } from "../../theme/types";

const createProfileStyles = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 20,
      justifyContent: 'flex-start',
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.text,
      textAlign: 'center',
      marginBottom: 20,
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
      marginTop: 12,
    },
    category: {
      fontSize: 16,
      color: theme.textSecondary,
      marginTop: 4,
    },
    buttonContainer: {
      marginTop: 30,
      alignSelf: 'center',
      width: '60%',
    },
  });

export default createProfileStyles;
