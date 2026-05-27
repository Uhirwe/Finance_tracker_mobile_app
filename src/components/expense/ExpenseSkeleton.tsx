import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { borderRadius, spacing } from '../../styles/spacing';

export const ExpenseSkeleton: React.FC = () => {
  const { colors } = useThemeColors();
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [opacity]);

  return (
    <>
      {[1, 2, 3, 4].map((i) => (
        <Animated.View
          key={i}
          style={[
            styles.row,
            { backgroundColor: colors.surfaceVariant, opacity },
          ]}
        />
      ))}
    </>
  );
};

const styles = StyleSheet.create({
  row: {
    height: 72,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
});
