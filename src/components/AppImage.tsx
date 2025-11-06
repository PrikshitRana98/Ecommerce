import React from 'react';
import {ImageStyle, StyleProp, ViewStyle} from 'react-native';
import FastImage, {FastImageProps, Source, ResizeMode} from 'react-native-fast-image';
import {View, StyleSheet} from 'react-native';
import {COLORS} from '../constants';
import {Shimmer} from './Shimmer';

export interface AppImageProps extends Omit<FastImageProps, 'source' | 'resizeMode'> {
  source: Source | number | string;
  resizeMode?: ResizeMode;
  containerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  showLoader?: boolean;
  fallbackSource?: Source | number;
}

export const AppImage: React.FC<AppImageProps> = ({
  source,
  resizeMode = FastImage.resizeMode.cover,
  containerStyle,
  imageStyle,
  showLoader = false,
  fallbackSource,
  onLoadStart,
  onLoadEnd,
  ...props
}) => {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(false);

  const handleLoadStart = () => {
    setLoading(true);
    setError(false);
    onLoadStart?.();
  };

  const handleLoadEnd = () => {
    setLoading(false);
    onLoadEnd?.();
  };

  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  const getImageSource = (): Source | number => {
    if (error && fallbackSource) {
      return fallbackSource;
    }
    if (typeof source === 'string') {
      return {uri: source, priority: FastImage.priority.normal};
    }
    return source;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <FastImage
        source={getImageSource()}
        style={[styles.image, imageStyle]}
        resizeMode={resizeMode}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        {...props}
      />
      {showLoader && loading && (
        <View style={styles.loaderContainer}>
          <Shimmer
            width="100%"
            height="100%"
            borderRadius={0}
            style={styles.shimmer}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
  },
});

