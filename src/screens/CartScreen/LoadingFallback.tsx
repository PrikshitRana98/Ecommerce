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
  // Render shimmer cart item
  const renderShimmerItem = useCallback(
    ({item}: {item: number}) => (
      <View style={styles.cartItem}>
        {/* Image shimmer */}
        <View style={styles.itemImageContainer}>
          <Shimmer
            width="100%"
            height={100}
            borderRadius={8}
            style={styles.itemImage}
          />
        </View>

        {/* Content shimmer */}
        <View style={styles.itemDetails}>
          <Shimmer
            width="80%"
            height={16}
            borderRadius={4}
            style={{marginBottom: 8}}
          />
          <Shimmer
            width="100%"
            height={12}
            borderRadius={4}
            style={{marginBottom: 4}}
          />
          <Shimmer
            width="60%"
            height={16}
            borderRadius={4}
            style={{marginTop: 8}}
          />
        </View>

        {/* Delete button shimmer */}
        <View style={styles.deleteButton}>
          <Shimmer width={24} height={24} borderRadius={12} />
        </View>
      </View>
    ),
    [],
  );

  const keyExtractor = useCallback((item: number) => item.toString(), []);

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FlatList
        data={shimmerData}
        renderItem={renderShimmerItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

