import React, {forwardRef} from 'react';
import {
  TextInput,
  TextInputProps,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {COLORS, FONT_SIZES, SPACING} from '../constants';
import {AppText} from './AppText';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: keyof typeof FONT_SIZES;
}

export const AppInput = forwardRef<TextInput, AppInputProps>(
  (
    {
      label,
      error,
      containerStyle,
      inputStyle,
      leftIcon,
      rightIcon,
      size = 'md',
      style,
      placeholderTextColor = COLORS.placeholder,
      ...props
    },
    ref,
  ) => {
    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <AppText
            size="sm"
            color="text"
            weight="500"
            marginBottom="xs"
            style={styles.label}>
            {label}
          </AppText>
        )}
        <View style={[styles.inputContainer, error && styles.inputContainerError]}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
          <TextInput
            ref={ref}
            style={[
              styles.input,
              {
                fontSize: FONT_SIZES[size],
                paddingLeft: leftIcon ? SPACING.md : SPACING.md,
                paddingRight: rightIcon ? SPACING.md : SPACING.md,
              },
              inputStyle,
              style,
            ]}
            placeholderTextColor={placeholderTextColor}
            {...props}
          />
          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>
        {error && (
          <AppText size="xs" color="error" marginTop="xs" style={styles.error}>
            {error}
          </AppText>
        )}
      </View>
    );
  },
);

AppInput.displayName = 'AppInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    minHeight: 48,
  },
  inputContainerError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    color: COLORS.text,
    paddingVertical: SPACING.sm,
  },
  leftIcon: {
    paddingLeft: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    paddingRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    marginTop: SPACING.xs,
  },
});

