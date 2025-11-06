import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/redux';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'react-native';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <StatusBar 
          backgroundColor="#FFFFFF" 
          barStyle="dark-content" 
          translucent={false}
        />
        <AppNavigator />
      </PersistGate>
    </Provider>
  );
}

export default App;
