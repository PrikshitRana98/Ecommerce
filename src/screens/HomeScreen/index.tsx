import React, {useState, useCallback, useMemo, Suspense, useRef, useEffect} from 'react';
import {View, FlatList, ActivityIndicator} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ErrorBoundary} from '../../components';
import {SettingsModal} from '../../components/SettingsModal';
import {staticProducts} from '../../data/products';
import {useAppSelector} from '../../redux/hooks';
import {RootStackParamList} from '../../navigation/AppNavigator';
import {Product} from '../../types';
import {COLORS, SPACING} from '../../constants';
import {styles} from './styles';
import {renderHeader} from './renderHeader';
import {renderProduct} from './renderProduct';
import {LoadingFallback} from './LoadingFallback';

const ITEMS_PER_PAGE = 20;
// Calculate item height more accurately
const ITEM_HEIGHT = 280; // Image (150) + Content padding + Footer
const ROW_HEIGHT = ITEM_HEIGHT + 16; // Item height + margin

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [settingsVisible, setSettingsVisible] = useState(false);
  // TEST MODE: Set to true to test LoadingFallback UI
  const [testLoadingMode, setTestLoadingMode] = useState(false);
  const cartItemIds = useAppSelector((state) => state.cart.itemIds);
  const cartCount = cartItemIds.length;

  // Pagination state
  const [displayedItems, setDisplayedItems] = useState<Product[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true);
  const pageRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Generate unique products with index for pagination
  const allProducts = useMemo(() => {
    const products: Product[] = [];
    // Generate more products by repeating staticProducts
    for (let i = 0; i < 50; i++) {
      staticProducts.forEach((product, index) => {
        products.push({
          ...product,
          id: `${product.id}-${i}-${index}`, // Unique ID for each product
        });
      });
    }
    return products;
  }, []);

  // Initialize with first page
  useEffect(() => {
    const startIndex = 0;
    const endIndex = ITEMS_PER_PAGE;
    const initialItems = allProducts.slice(startIndex, endIndex);
    setDisplayedItems(initialItems);
    pageRef.current = 1;
    if (endIndex >= allProducts.length) {
      setHasMoreData(false);
    }
  }, [allProducts]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const loadMoreItems = useCallback(() => {
    if (isLoadingMore || !hasMoreData) return;

    setIsLoadingMore(true);
    
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Simulate API delay
    timeoutRef.current = setTimeout(() => {
      const startIndex = pageRef.current * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const newItems = allProducts.slice(startIndex, endIndex);

      if (newItems.length > 0) {
        setDisplayedItems((prev) => [...prev, ...newItems]);
        pageRef.current += 1;
        
        // Check if there's more data
        if (endIndex >= allProducts.length) {
          setHasMoreData(false);
        }
      } else {
        setHasMoreData(false);
      }
      
      setIsLoadingMore(false);
      timeoutRef.current = null;
    }, 300);
  }, [allProducts, isLoadingMore, hasMoreData]);

  const handleCartPress = useCallback(() => {
    navigation.navigate('Cart');
  }, [navigation]);

  const handleSettingsPress = useCallback(() => {
    setSettingsVisible(true);
  }, []);

  const renderProductItem = useCallback(
    ({item}: {item: Product}) => {
      return renderProduct({item});
    },
    [],
  );

  const renderHeaderComponent = useCallback(
    () =>
      renderHeader({
        cartCount,
        onCartPress: handleCartPress,
        onSettingsPress: handleSettingsPress,
      }),
    [cartCount, handleCartPress, handleSettingsPress],
  );

  const keyExtractor = useCallback((item: Product) => {
    return item.id;
  }, []);

  const getItemLayout = useCallback(
    (_: any, index: number) => {
      const rowIndex = Math.floor(index / 2);
      return {
        length: ROW_HEIGHT,
        offset: ROW_HEIGHT * rowIndex,
        index,
      };
    },
    [],
  );

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMoreData) {
      loadMoreItems();
    }
  }, [isLoadingMore, hasMoreData, loadMoreItems]);

  // TEST MODE: Show LoadingFallback directly for testing
  if (testLoadingMode) {
    return (
      <ErrorBoundary>
        <SafeAreaView style={styles.container}>
          <LoadingFallback renderHeader={renderHeaderComponent} />
        </SafeAreaView>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <SafeAreaView style={styles.container}>
        <Suspense fallback={<LoadingFallback renderHeader={renderHeaderComponent} />}>
          <View style={styles.contentContainer}>
          {renderHeaderComponent()}
          <FlatList
            data={displayedItems}
            renderItem={renderProductItem}
            keyExtractor={keyExtractor}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            getItemLayout={getItemLayout}
            removeClippedSubviews={false}
            maxToRenderPerBatch={20}
            windowSize={5}
            initialNumToRender={20}
            updateCellsBatchingPeriod={100}
            onEndReached={handleEndReached}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              isLoadingMore ? (
                <View style={{padding: SPACING.lg, alignItems: 'center'}}>
                  <ActivityIndicator size="small" color={COLORS.primary} />
                </View>
              ) : null
            }
          />
          <SettingsModal
            visible={settingsVisible}
            onClose={() => setSettingsVisible(false)}
          />
          </View>
        </Suspense>
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default HomeScreen;

