import React, {memo, useCallback} from 'react';
import {View, TouchableOpacity} from 'react-native';
import {Product} from '../../types';
import {AppText, AppImage} from '../../components';
import {styles} from './styles';

interface CartItem {
  product: Product;
  cartItemId: string;
}

interface RenderCartItemProps {
  item: CartItem;
  onRemoveItem: (cartItemId: string) => void;
}

const CartItemComponent = memo(({item, onRemoveItem}: RenderCartItemProps) => {
  const handleRemove = useCallback(() => {
    onRemoveItem(item.cartItemId);
  }, [item.cartItemId, onRemoveItem]);

  return (
    <View style={styles.cartItem}>
      <View style={styles.itemImageContainer}>
        <AppImage
          source={item.product.image}
          style={styles.itemImage}
          resizeMode="cover"
          showLoader
        />
      </View>

      <View style={styles.itemDetails}>
        <AppText size="md" weight="600" color="text" numberOfLines={2}>
          {item.product.name}
        </AppText>
        <AppText
          size="sm"
          color="textSecondary"
          numberOfLines={1}
          marginTop="xs">
          {item.product.description}
        </AppText>
        <View style={styles.bottomContainer}>
        <AppText size="lg" weight="bold" color="primary" marginTop="sm">
          ${item.product.price.toFixed(2)}
        </AppText>
        <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleRemove}
        activeOpacity={0.7}
        accessibilityLabel="Remove item from cart"
        accessibilityRole="button">
        <AppText size="md" color="error">
          🗑️
        </AppText>
      </TouchableOpacity>
      </View>
      </View>

      
    </View>
  );
});

CartItemComponent.displayName = 'CartItemComponent';

export const renderCartItem = ({
  item,
  onRemoveItem,
}: RenderCartItemProps) => <CartItemComponent item={item} onRemoveItem={onRemoveItem} />;

