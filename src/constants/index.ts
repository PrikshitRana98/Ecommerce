// App constants

export const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://api.yourapp.com/api';

export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
  CART_DATA: 'cart_data',
} as const;

export const SCREEN_NAMES = {
  SPLASH: 'Splash',
  HOME: 'Home',
  PRODUCTS: 'Products',
  PRODUCT_DETAIL: 'ProductDetail',
  CART: 'Cart',
  CHECKOUT: 'Checkout',
  ORDERS: 'Orders',
  PROFILE: 'Profile',
  LOGIN: 'Login',
  REGISTER: 'Register',
} as const;

export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  lightText: '#FFFFFF',
  border: '#C6C6C8',
  borderLight: '#E5E5EA',
  borderDark: '#8E8E93',
  shadow: 'rgba(0, 0, 0, 0.1)',
  shadowDark: 'rgba(0, 0, 0, 0.2)',
  shadowLight: 'rgba(0, 0, 0, 0.05)',
  disabled: '#C7C7CC',
  placeholder: '#8E8E93',
  divider: '#E5E5EA',
  overlay: 'rgba(0, 0, 0, 0.5)',
  inputBackground: '#F2F2F7',
  cardBackground: '#FFFFFF',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

