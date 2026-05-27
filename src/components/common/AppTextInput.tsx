import React from 'react';
import {
  Platform,
  StyleSheet,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from 'react-native';
import { HelperText, Text, TextInput as PaperTextInput } from 'react-native-paper';
import type { TextInputProps as PaperTextInputProps } from 'react-native-paper';
import { useThemeColors } from '../../hooks/useThemeColors';
import { borderRadius, spacing } from '../../styles/spacing';

type Props = PaperTextInputProps & {
  errorMessage?: string;
};

/**
 * Cross-platform text input.
 * Web: native RN TextInput (Paper TextInput often blocks typing on web).
 * iOS/Android: React Native Paper outlined input.
 */
type AppTextInputComponent = React.FC<Props> & {
  Icon: typeof PaperTextInput.Icon;
};

const AppTextInputBase: React.FC<Props> = ({
  errorMessage,
  error,
  style,
  label,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  autoComplete,
  multiline,
  numberOfLines,
  left,
  right,
  ...rest
}) => {
  const { colors } = useThemeColors();
  const hasError = error || !!errorMessage;

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webField}>
        {label ? (
          <Text style={[styles.webLabel, { color: colors.textSecondary }]}>{label}</Text>
        ) : null}
        <View
          style={[
            styles.webInputWrap,
            {
              borderColor: hasError ? colors.error : colors.border,
              backgroundColor: colors.surface,
            },
          ]}
        >
          <RNTextInput
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete as RNTextInputProps['autoComplete']}
            multiline={multiline}
            numberOfLines={numberOfLines}
            placeholderTextColor={colors.textSecondary}
            style={[
              styles.webInput,
              { color: colors.text },
              multiline && styles.webMultiline,
              style as object,
            ]}
            editable
            {...(rest as RNTextInputProps)}
          />
        </View>
        {errorMessage ? (
          <HelperText type="error" visible>
            {errorMessage}
          </HelperText>
        ) : null}
      </View>
    );
  }

  return (
    <>
      <PaperTextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        mode="outlined"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoComplete={autoComplete}
        multiline={multiline}
        numberOfLines={numberOfLines}
        error={hasError}
        style={[styles.input, style]}
        left={left}
        right={right}
        {...rest}
      />
      {errorMessage ? (
        <HelperText type="error" visible={!!errorMessage}>
          {errorMessage}
        </HelperText>
      ) : null}
    </>
  );
};

const styles = StyleSheet.create({
  input: { marginBottom: 4 },
  webField: { marginBottom: spacing.sm },
  webLabel: { fontSize: 12, marginBottom: 4, fontWeight: '500' },
  webInputWrap: {
    borderWidth: 1,
    borderRadius: borderRadius.sm,
    minHeight: 48,
    justifyContent: 'center',
  },
  webInput: {
    fontSize: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    width: '100%',
    outlineStyle: 'none',
  } as object,
  webMultiline: { minHeight: 80, textAlignVertical: 'top' },
});

export const AppTextInput = AppTextInputBase as AppTextInputComponent;
AppTextInput.Icon = PaperTextInput.Icon;
