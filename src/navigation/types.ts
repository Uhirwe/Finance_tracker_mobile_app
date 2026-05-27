export type MainTabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  AddExpense: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Main: { screen?: keyof MainTabParamList };
  ExpenseDetails: { expenseId: string };
  Settings: undefined;
};
