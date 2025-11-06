import React, {useCallback} from 'react';
import {View, FlatList} from 'react-native';
import {Shimmer} from '../../components';
import {styles} from './styles';

interface LoadingFallbackProps {
  renderHeader: () => React.ReactNode;
}

// Create shimmer data for FlatList
const shimmerData = Array.from({length: 6}, (_, index) => index);

export const LoadingFallback: React.FC<LoadingFallbackProps> = ({
  renderHeader,
}) => {
  // Render shimmer product card
  const renderShimmerItem = useCallback(
    ({item}: {item: number}) => (
      <View style={styles.shimmerProductWrapper}>
        <View style={styles.shimmerCard}>
          {/* Image shimmer */}
          <Shimmer
            width="100%"
            height={150}
            borderRadius={0}
            style={styles.shimmerImage}
          />
          {/* Content shimmer */}
          <View style={styles.shimmerContent}>
            {/* Title shimmer */}
            <Shimmer
              width="80%"
              height={16}
              borderRadius={4}
              style={styles.shimmerTitle}
            />
            {/* Description shimmer */}
            <Shimmer
              width="100%"
              height={12}
              borderRadius={4}
              style={styles.shimmerDescription}
            />
            <Shimmer
              width="60%"
              height={12}
              borderRadius={4}
              style={styles.shimmerDescription}
            />
            {/* Footer shimmer */}
            <View style={styles.shimmerFooter}>
              <Shimmer
                width={60}
                height={16}
                borderRadius={4}
              />
              <Shimmer
                width={80}
                height={32}
                borderRadius={8}
              />
            </View>
          </View>
        </View>
      </View>
    ),
    [],
  );

  const keyExtractor = useCallback((item: number) => item.toString(), []);

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: 280, // Approximate item height
      offset: 280 * Math.floor(index / 2),
      index,
    }),
    [],
  );

  return (
    <View style={styles.loadingContainer}>
      {renderHeader()}
      <FlatList
        data={shimmerData}
        renderItem={renderShimmerItem}
        keyExtractor={keyExtractor}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        updateCellsBatchingPeriod={50}
      />
    </View>
  );
};

