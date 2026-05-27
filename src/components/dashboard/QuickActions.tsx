import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { borderRadius, spacing } from '../../styles/spacing';

interface Action {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
  color?: string;
}

interface Props {
  actions: Action[];
}

export const QuickActions: React.FC<Props> = ({ actions }) => {
  const { colors } = useThemeColors();

  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <TouchableOpacity
          key={action.label}
          style={[styles.action, { backgroundColor: colors.surface }]}
          onPress={action.onPress}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.icon,
              { backgroundColor: (action.color ?? colors.primary) + '20' },
            ]}
          >
            <MaterialCommunityIcons
              name={action.icon}
              size={24}
              color={action.color ?? colors.primary}
            />
          </View>
          <Text style={[styles.label, { color: colors.text }]}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  action: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    elevation: 2,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: { fontSize: 12, fontWeight: '600' },
});
