import React, {memo} from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {Product} from '../types';
import {COLORS, SPACING, FONT_SIZES} from '../constants';
import {AppText} from './AppText';
import {AppButton} from './AppButton';
import {AppImage} from './AppImage';
import {useAppSelector, useAppDispatch} from '../redux/hooks';
import {addToCart, removeFromCart} from '../redux/slices/cartSlice';

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = memo(({product, onPress}) => {
  const dispatch = useAppDispatch();
  const cartItemIds = useAppSelector((state) => state.cart.itemIds);
  const isInCart = cartItemIds.includes(product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(addToCart(product.id));
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <AppImage
          source={product.image}
          style={styles.image}
          resizeMode="cover"
          showLoader
        />
      </View>

      <View style={styles.content}>
        <AppText
          size="sm"
          weight="600"
          color="text"
          numberOfLines={2}
          marginBottom="xs">
          {product.name}
        </AppText>

        <AppText
          size="xs"
          color="textSecondary"
          numberOfLines={2}
          marginBottom="sm">
          {product.description}
        </AppText>

        <View style={styles.footer}>
          <AppText size="md" weight="bold" color="primary">
            ${product.price.toFixed(2)}
          </AppText>

          <View style={styles.buttonContainer}>
            <AppButton
              title={isInCart ? 'Added' : 'Add to Cart'}
              variant={isInCart ? 'outline' : 'primary'}
              size="small"
              onPress={handleAddToCart}
              containerStyle={styles.button}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

ProductCard.displayName = 'ProductCard';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    shadowColor: COLORS.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  buttonContainer: {
    flexShrink: 1,
  },
  button: {
    flex: 0,
    paddingHorizontal: SPACING.sm,
    minHeight: 32,
  },
  buttonText: {
    fontSize: FONT_SIZES.xs,
  },
});

