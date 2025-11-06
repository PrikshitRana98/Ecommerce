import AsyncStorage from '@react-native-async-storage/async-storage';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['cart'], // Only persist cart slice
  // blacklist: ['app'], // Don't persist app slice (loading states, etc.)
};

export default persistConfig;

