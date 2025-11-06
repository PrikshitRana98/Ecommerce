import React, {memo} from 'react';
import {View} from 'react-native';
import {ProductCard} from '../../components/ProductCard';
import {Product} from '../../types';
import {styles} from './styles';

interface RenderProductProps {
  item: Product;
}

const ProductItem = memo(({item}: RenderProductProps) => (
  <View style={styles.productWrapper}>
    <ProductCard product={item} />
  </View>
));

ProductItem.displayName = 'ProductItem';

export const renderProduct = ({item}: RenderProductProps) => (
  <ProductItem item={item} />
);

