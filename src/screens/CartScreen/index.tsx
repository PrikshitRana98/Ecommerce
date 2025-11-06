// Cart Screen

import React, {useMemo, useCallback, Suspense} from 'react';
import {View, ScrollView, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useAppSelector, useAppDispatch} from '../../redux/hooks';
import {removeFromCart} from '../../redux/slices/cartSlice';
import {staticProducts} from '../../data/products';
import {Product} from '../../types';
import {RootStackParamList} from '../../navigation/AppNavigator';
import {ErrorBoundary} from '../../components';
import {styles} from './styles';
import {renderHeader} from './renderHeader';
import {renderEmptyState} from './renderEmptyState';
import {renderCartItem} from './renderCartItem';
import {LoadingFallback} from './LoadingFallback';

type CartScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Cart'
>;

const CartScreen = () => {
  const navigation = useNavigation<CartScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const cartItemIds = useAppSelector((state) => state.cart.itemIds);

  // Get cart items by matching itemIds with products
  // Extract base product ID from generated IDs (e.g., "1-0-0" -> "1")
  // Store both the product and the original cart item ID
  const cartItems = useMemo(() => {
    return cartItemIds
      .map((cartItemId) => {
        // Extract base product ID (first part before any dashes)
        const baseId = cartItemId.split('-')[0];
        const product = staticProducts.find((product) => product.id === baseId);
        return product ? {product, cartItemId} : null;
      })
      .filter((item): item is {product: Product; cartItemId: string} => item !== null);
  }, [cartItemIds]);

  const handleRemoveItem = useCallback(
    (cartItemId: string) => {
      dispatch(removeFromCart(cartItemId));
    },
    [dispatch],
  );

  const handleBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const renderHeaderComponent = useCallback(
    () => renderHeader({cartItemsCount: cartItems.length, onBackPress: handleBackPress}),
    [cartItems.length, handleBackPress],
  );

  const renderCartItemComponent = useCallback(
    ({item}: {item: {product: Product; cartItemId: string}}) =>
      renderCartItem({item, onRemoveItem: handleRemoveItem}),
    [handleRemoveItem],
  );

  const keyExtractor = useCallback(
    (item: {product: Product; cartItemId: string}) => item.cartItemId,
    [],
  );

  return (
    <ErrorBoundary>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <Suspense  fallback={<LoadingFallback renderHeader={renderHeaderComponent} />}>
          {renderHeaderComponent()}
          <View style={styles.contentContainer}>
          {cartItems.length === 0 ? (
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}>
              {renderEmptyState()}
            </ScrollView>
          ) : (
            <FlatList
              data={cartItems}
              renderItem={renderCartItemComponent}
              keyExtractor={keyExtractor}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={<View style={styles.footer} />}
            />
          )}
          </View>
        </Suspense>
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default CartScreen;

