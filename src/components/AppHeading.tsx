import React from 'react';
import {TextProps, StyleSheet} from 'react-native';
import {AppText, AppTextProps} from './AppText';
import {FONT_SIZES} from '../constants';

export interface AppHeadingProps extends Omit<AppTextProps, 'size'> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: keyof typeof FONT_SIZES;
}

const headingSizes: Record<number, keyof typeof FONT_SIZES> = {
  1: 'xxxl',
  2: 'xxl',
  3: 'xl',
  4: 'lg',
  5: 'md',
  6: 'sm',
};

export const AppHeading: React.FC<AppHeadingProps> = ({
  level = 1,
  size,
  weight = 'bold',
  color = 'text',
  style,
  children,
  ...props
}) => {
  const headingSize = size || headingSizes[level];

  return (
    <AppText
      size={headingSize}
      weight={weight}
      color={color}
      style={[styles.heading, style]}
      {...props}>
      {children}
    </AppText>
  );
};

const styles = StyleSheet.create({
  heading: {
    
  },
});

