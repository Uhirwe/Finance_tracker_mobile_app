import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Divider, List, Switch, Text } from 'react-native-paper';
import { ScreenContainer } from '../components/common/ScreenContainer';
import { COMPANY_NAME } from '../constants/config';
import { useThemeColors } from '../hooks/useThemeColors';
import { spacing } from '../styles/spacing';

export const SettingsScreen: React.FC = () => {
  const { colors, mode, toggleTheme } = useThemeColors();
  const isDark = mode === 'dark';

  return (
    <ScreenContainer edges={[]}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text
          variant="headlineSmall"
          style={{ color: colors.text, fontWeight: '700', marginBottom: spacing.md }}
        >
          Settings
        </Text>

        <List.Section style={[styles.section, { backgroundColor: colors.surface }]}>
          <List.Subheader>Appearance</List.Subheader>
          <List.Item
            title="Dark Mode"
            description={isDark ? 'Enabled' : 'Disabled'}
            left={(props) => (
              <List.Icon {...props} icon={isDark ? 'weather-night' : 'white-balance-sunny'} />
            )}
            right={() => (
              <Switch value={isDark} onValueChange={toggleTheme} color={colors.primary} />
            )}
          />
        </List.Section>

        <List.Section style={[styles.section, { backgroundColor: colors.surface }]}>
          <List.Subheader>Notifications</List.Subheader>
          <List.Item
            title="Budget Alerts"
            description="Notify when 80% of budget is used"
            left={(props) => <List.Icon {...props} icon="bell-ring" />}
            right={() => <Switch value={true} disabled color={colors.primary} />}
          />
        </List.Section>

        <List.Section style={[styles.section, { backgroundColor: colors.surface }]}>
          <List.Subheader>Data</List.Subheader>
          <List.Item
            title="Offline Cache"
            description="Expenses cached locally for offline access"
            left={(props) => <List.Icon {...props} icon="cloud-download" />}
          />
        </List.Section>

        <Divider style={{ marginVertical: spacing.lg }} />

        <View style={styles.about}>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
            ABCD Finance Tracker v1.0.0
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 4 }}>
            © {new Date().getFullYear()} {COMPANY_NAME}
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
  section: { borderRadius: 12, marginBottom: spacing.md },
  about: { alignItems: 'center' },
});
