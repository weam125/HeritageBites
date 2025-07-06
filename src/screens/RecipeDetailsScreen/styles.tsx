import { StyleSheet } from "react-native";
import { ThemeType } from "../../theme/types";

const createRecipeDetailsStyles = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      padding: 16,
      backgroundColor: theme.background,
      flex: 1,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginBottom: 12,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 4,
      color: theme.text,
    },
    subtitle: {
      fontSize: 16,
      color: theme.textSecondary,
      marginBottom: 12,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 12,
      color: theme.text,
    },
    text: {
      fontSize: 16,
      marginVertical: 2,
      color: theme.text,
    },
  });

export default createRecipeDetailsStyles;
