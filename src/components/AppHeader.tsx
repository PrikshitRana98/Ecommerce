import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {AppHeading, AppHeadingProps} from './AppHeading';
import {SPACING} from '../constants';

export interface AppHeaderProps {
  title?: string;
  titleProps?: Omit<AppHeadingProps, 'children'>;
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
  containerStyle?: ViewStyle;
  leftContainerStyle?: ViewStyle;
  centerContainerStyle?: ViewStyle;
  rightContainerStyle?: ViewStyle;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  titleProps,
  leftComponent,
  rightComponent,
  containerStyle,
  leftContainerStyle,
  centerContainerStyle,
  rightContainerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {/* Left Component */}
      <View style={[styles.leftContainer, leftContainerStyle]}>
        {leftComponent}
      </View>

      {/* Center Heading */}
      <View style={[styles.centerContainer, centerContainerStyle]}>
        {title && (
          <AppHeading level={2} {...titleProps}>
            {title}
          </AppHeading>
        )}
      </View>

      {/* Right Component */}
      <View style={[styles.rightContainer, rightContainerStyle]}>
        {rightComponent}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: 56,
  },
  leftContainer: {
    flex: 0,
    alignItems: 'flex-start',
    justifyContent: 'center',
    minWidth: 40,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
  },
  rightContainer: {
    flex: 0,
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 40,
  },
});

