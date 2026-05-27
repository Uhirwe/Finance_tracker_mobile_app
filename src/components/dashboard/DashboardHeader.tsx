import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { getDisplayName } from '../../utils/userHelpers';
import type { User } from '../../types';
import { spacing } from '../../styles/spacing';

interface Props {
  user: User | null;
}

export const DashboardHeader: React.FC<Props> = ({ user }) => {
  const { colors } = useThemeColors();

  return (
    <View style={styles.header}>
      <Text style={{ color: colors.textSecondary, fontSize: 14 }}>Welcome back,</Text>
      <Text variant="headlineSmall" style={{ color: colors.text, fontWeight: '700' }}>
        {getDisplayName(user)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { marginBottom: spacing.lg },
});
