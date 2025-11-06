import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
  StyleSheet,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {COLORS, FONT_SIZES, SPACING} from '../constants';
import {AppText} from './AppText';

export interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  containerStyle,
  textStyle,
  style,
  onPress,
  ...props
}) => {
  const isDisabled = disabled || loading;

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      ...(fullWidth && {width: '100%'}),
    };

    const sizeStyles = {
      small: {
        paddingVertical: SPACING.xs,
        paddingHorizontal: SPACING.md,
        minHeight: 36,
      },
      medium: {
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.lg,
        minHeight: 48,
      },
      large: {
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        minHeight: 56,
      },
    };

    const variantStyles = {
      primary: {
        backgroundColor: isDisabled ? COLORS.disabled : COLORS.primary,
      },
      secondary: {
        backgroundColor: isDisabled ? COLORS.disabled : COLORS.secondary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: isDisabled ? COLORS.disabled : COLORS.primary,
      },
      text: {
        backgroundColor: 'transparent',
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getTextColor = (): keyof typeof COLORS => {
    if (isDisabled) return 'textSecondary';
    if (variant === 'outline' || variant === 'text') return 'primary';
    return 'lightText';
  };

  const getTextSize = (): keyof typeof FONT_SIZES => {
    if (size === 'small') return 'sm';
    if (size === 'large') return 'lg';
    return 'md';
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), containerStyle, style]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...props}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' || variant === 'text' ? COLORS.primary : COLORS.lightText}
          size="small"
        />
      ) : (
        <>
          {leftIcon && <View style={styles.icon}>{leftIcon}</View>}
          <AppText
            size={getTextSize()}
            color={getTextColor()}
            weight="600"
            style={[styles.buttonText, textStyle]}>
            {title}
          </AppText>
          {rightIcon && <View style={styles.icon}>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonText: {
    textAlign: 'center',
  },
  icon: {
    marginHorizontal: SPACING.xs,
  },
});

