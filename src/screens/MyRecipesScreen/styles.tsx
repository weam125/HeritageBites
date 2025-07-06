import { StyleSheet } from "react-native";
import { ThemeType } from "../../theme/types";

const createMyRecipesStyles = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: theme.background,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 8,
      marginBottom: 10,
      overflow: 'hidden',
      elevation: 3,
    },
    infoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    image: {
      width: '95%',
      height: 200,
      borderRadius: 8,
      alignSelf: 'center',
      top: 10,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 8,
      left: 10,
      color: theme.text,
    },
    description: {
      fontSize: 14,
      color: theme.textSecondary,
      left: 10,
      marginBottom:10
    },
    modalContainer: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
      backgroundColor: theme.background,
    },
    modalTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      textAlign: 'center',
      color: theme.text,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 8,
      padding: 10,
      marginVertical: 8,
      color: theme.text,
      backgroundColor: theme.inputBackground,
    },
    inputdesc: {
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 8,
      padding: 10,
      marginVertical: 8,
      height: 120,
      textAlignVertical: 'top',
      color: theme.text,
      backgroundColor: theme.inputBackground,
    },
    previewImage: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      marginVertical: 10,
    },
    modalButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
  });

export default createMyRecipesStyles;
