import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Divider, List, Text } from 'react-native-paper';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { DEFAULT_BUDGET, COMPANY_NAME } from '../constants/config';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../context/ExpenseContext';
import { useAppNavigation } from '../hooks/useAppNavigation';
import { useThemeColors } from '../hooks/useThemeColors';
import { calculateTotal } from '../utils/expenseAnalytics';
import { formatCurrency } from '../utils/formatters';
import { getDisplayName } from '../utils/userHelpers';
import { spacing } from '../styles/spacing';

export const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const { expenses } = useExpenses();
  const { colors } = useThemeColors();
  const { goToSettings } = useAppNavigation();

  const totalSpent = calculateTotal(expenses);
  const budget = user?.budget ?? DEFAULT_BUDGET;
  const initials = getDisplayName(user)
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Avatar.Text size={72} label={initials} style={{ backgroundColor: colors.primary }} />
          <Text variant="titleLarge" style={{ color: colors.text, fontWeight: '700', marginTop: 12 }}>
            {getDisplayName(user)}
          </Text>
          <Text style={{ color: colors.textSecondary }}>{user?.username}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: 4 }}>
            {COMPANY_NAME}
          </Text>
        </View>

        <View style={[styles.stats, { backgroundColor: colors.surface }]}>
          <View style={styles.stat}>
            <Text variant="titleMedium" style={{ color: colors.primary, fontWeight: '700' }}>
              {expenses.length}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Expenses</Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.stat}>
            <Text variant="titleMedium" style={{ color: colors.error, fontWeight: '700' }}>
              {formatCurrency(totalSpent)}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Total Spent</Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.stat}>
            <Text variant="titleMedium" style={{ color: colors.secondary, fontWeight: '700' }}>
              {formatCurrency(budget)}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Budget</Text>
          </View>
        </View>

        <List.Section style={{ backgroundColor: colors.surface, borderRadius: 12 }}>
          <List.Item
            title="Settings"
            description="Theme, notifications & preferences"
            left={(props) => <List.Icon {...props} icon="cog" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={goToSettings}
          />
          <List.Item
            title="User ID"
            description={user?.id}
            left={(props) => <List.Icon {...props} icon="identifier" />}
          />
        </List.Section>

        <Button
          mode="outlined"
          icon="logout"
          onPress={logout}
          textColor={colors.error}
          style={styles.logout}
        >
          Sign Out
        </Button>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
  card: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: 16,
    marginBottom: spacing.md,
    elevation: 2,
  },
  stats: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    elevation: 2,
  },
  stat: { flex: 1, alignItems: 'center' },
  divider: { width: 1, height: '100%' },
  logout: { marginTop: spacing.lg, borderColor: '#EF4444' },
});
