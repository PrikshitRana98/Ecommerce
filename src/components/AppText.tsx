import React from 'react';
import {Text, TextProps, StyleSheet} from 'react-native';
import {COLORS, FONT_SIZES, SPACING} from '../constants';

export interface AppTextProps extends TextProps {
  size?: keyof typeof FONT_SIZES;
  color?: keyof typeof COLORS;
  weight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  align?: 'left' | 'center' | 'right' | 'justify';
  margin?: keyof typeof SPACING;
  marginTop?: keyof typeof SPACING;
  marginBottom?: keyof typeof SPACING;
  marginLeft?: keyof typeof SPACING;
  marginRight?: keyof typeof SPACING;
  padding?: keyof typeof SPACING;
  numberOfLines?: number;
  children: React.ReactNode;
}

export const AppText: React.FC<AppTextProps> = ({
  size = 'md',
  color = 'text',
  weight = 'normal',
  align = 'left',
  margin,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  padding,
  numberOfLines,
  style,
  children,
  ...props
}) => {
  const textStyle = [
    styles.text,
    {
      fontSize: FONT_SIZES[size],
      color: COLORS[color],
      fontWeight: weight,
      textAlign: align,
      ...(margin && {margin: SPACING[margin]}),
      ...(marginTop && {marginTop: SPACING[marginTop]}),
      ...(marginBottom && {marginBottom: SPACING[marginBottom]}),
      ...(marginLeft && {marginLeft: SPACING[marginLeft]}),
      ...(marginRight && {marginRight: SPACING[marginRight]}),
      ...(padding && {padding: SPACING[padding]}),
    },
    style,
  ];

  return (
    <Text style={textStyle} numberOfLines={numberOfLines} {...props}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: undefined, // Use system default font
  },
});

