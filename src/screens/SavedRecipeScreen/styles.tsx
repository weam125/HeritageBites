import { StyleSheet } from 'react-native';
import { ThemeType } from '../../theme/types';

const createSavedStyles = (theme: ThemeType) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
      padding: 12,
    },
    listContainer: {
      padding: 12,
      backgroundColor: theme.background,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      elevation: 3,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
    },
    infoContainer: {
      marginTop: 8,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
    },
    category: {
      fontSize: 14,
      color: theme.textSecondary,
      marginTop: 4,
    },
    description: {
      fontSize: 14,
      color: theme.textSecondary,
      marginTop: 6,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.background,
    },
    modalContainer: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
      backgroundColor: theme.background,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center',
      color: theme.text,
    },
    input: {
      borderWidth: 1,
      borderColor: theme.border,
      padding: 12,
      borderRadius: 8,
      marginBottom: 12,
      color: theme.text,
      backgroundColor: theme.inputBackground,
    },
    modalButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
  });

export default createSavedStyles;
