import { StyleSheet } from "react-native";
import { ThemeType } from "../../theme/types";

const createRecipesStyles = (theme: ThemeType) =>
  StyleSheet.create({
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    listContainer: {
      padding: 10,
      backgroundColor: theme.background,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 8,
      marginBottom: 10,
      overflow: 'hidden',
      elevation: 3,
    },
    image: {
      width: '90%',
      height: 200,
      alignSelf: 'center',
      top: 10,
      borderRadius: 8,
    },
    infoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      top: 5,
      left: 10,
      color: theme.text,
    },
    category: {
      fontSize: 14,
      color: theme.textSecondary,
      marginTop: 4,
      left: 20,
      marginBottom: 10,
    },
    searchInput: {
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 8,
      padding: 10,
      margin: 10,
      top: 10,
      backgroundColor: theme.inputBackground,
      color: theme.text,
    },
  });

export default createRecipesStyles;
