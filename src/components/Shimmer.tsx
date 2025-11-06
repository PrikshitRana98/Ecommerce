import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated, ViewStyle, StyleProp} from 'react-native';
import {COLORS} from '../constants';

export interface ShimmerProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  shimmerColor?: string;
  backgroundColor?: string;
  duration?: number;
  children?: React.ReactNode;
}

/**
 * Optimized Shimmer component for loading states
 * Can be used with React Suspense as a fallback UI
 * 
 * @example
 * // Basic usage
 * <Shimmer width={200} height={20} />
 * 
 * // With Suspense
 * <Suspense fallback={<Shimmer width="100%" height={100} />}>
 *   <YourComponent />
 * </Suspense>
 */
export const Shimmer: React.FC<ShimmerProps> = React.memo(
  ({
    width = '100%',
    height = 20,
    borderRadius = 4,
    style,
    shimmerColor = COLORS.borderLight,
    backgroundColor = COLORS.background,
    duration = 1500,
    children,
  }) => {
    const animatedValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      const animation = Animated.loop(
        Animated.timing(animatedValue, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }),
      );

      animation.start();

      return () => {
        animation.stop();
      };
    }, [animatedValue, duration]);

    // Create a diagonal shimmer effect
    const translateX = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [-200, 200],
    });

    const opacity = animatedValue.interpolate({
      inputRange: [0, 0.3, 0.5, 0.7, 1],
      outputRange: [0.3, 0.7, 1, 0.7, 0.3],
    });

    const secondaryTranslateX = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [200, -200],
    });

    const secondaryOpacity = animatedValue.interpolate({
      inputRange: [0, 0.3, 0.5, 0.7, 1],
      outputRange: [0.2, 0.5, 0.7, 0.5, 0.2],
    });

    return (
      <View
        style={[
          styles.container,
          {
            width,
            height,
            borderRadius,
            backgroundColor,
          },
          style,
        ]}
        testID="shimmer-container">
        {children || (
          <>
            {/* Base shimmer layer */}
            <Animated.View
              style={[
                styles.shimmer,
                {
                  transform: [{translateX}],
                  opacity,
                },
              ]}>
              <View
                style={[
                  styles.shimmerGradient,
                  {
                    backgroundColor: shimmerColor,
                  },
                ]}
              />
            </Animated.View>
            {/* Secondary shimmer layer for depth */}
            <Animated.View
              style={[
                styles.shimmer,
                styles.shimmerSecondary,
                {
                  transform: [{translateX: secondaryTranslateX}],
                  opacity: secondaryOpacity,
                },
              ]}>
              <View
                style={[
                  styles.shimmerGradient,
                  {
                    backgroundColor: shimmerColor,
                  },
                ]}
              />
            </Animated.View>
          </>
        )}
      </View>
    );
  },
);

Shimmer.displayName = 'Shimmer';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: '-50%',
    width: '50%',
    height: '100%',
  },
  shimmerSecondary: {
    left: '50%',
  },
  shimmerGradient: {
    width: '100%',
    height: '100%',
    transform: [{skewX: '-20deg'}],
  },
});

