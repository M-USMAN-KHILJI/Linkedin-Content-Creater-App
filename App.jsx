import React from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StackNavigation from './src/navigation/StackNavigation';
import store from './src/store';

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StackNavigation />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
