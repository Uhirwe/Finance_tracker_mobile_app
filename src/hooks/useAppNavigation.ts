import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { MainTabParamList, RootStackParamList } from '../navigation/types';

type AppNavigation = NativeStackNavigationProp<RootStackParamList>;

/** Typed navigation helpers — keeps screen code readable. */
export const useAppNavigation = () => {
  const navigation = useNavigation<AppNavigation>();

  const goToTab = (screen: keyof MainTabParamList) => {
    navigation.navigate('Main', { screen });
  };

  const goToExpenseDetails = (expenseId: string) => {
    navigation.navigate('ExpenseDetails', { expenseId });
  };

  const goToSettings = () => navigation.navigate('Settings');

  return { navigation, goToTab, goToExpenseDetails, goToSettings };
};
