import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
} from 'react-native';

interface Props extends ScrollViewProps {
  children: React.ReactNode;
}

/** Scroll wrapper that avoids KeyboardAvoidingView issues on web. */
export const KeyboardAwareScroll: React.FC<Props> = ({
  children,
  contentContainerStyle,
  ...rest
}) => {
  if (Platform.OS === 'web') {
    return (
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        keyboardShouldPersistTaps="handled"
        {...rest}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={contentContainerStyle}
        keyboardShouldPersistTaps="handled"
        {...rest}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
