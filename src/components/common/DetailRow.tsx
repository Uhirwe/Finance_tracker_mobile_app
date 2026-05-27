import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing } from '../../styles/spacing';

interface Props {
  label: string;
  value: string;
}

export const DetailRow: React.FC<Props> = ({ label, value }) => {
  const { colors } = useThemeColors();

  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <Text style={{ color: colors.textSecondary }}>{label}</Text>
      <Text
        style={[styles.value, { color: colors.text }]}
        numberOfLines={2}
      >
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  value: {
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right',
  },
});
