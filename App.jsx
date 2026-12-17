import React from 'react';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import StackNavigation from './src/navigation/StackNavigation';
import { ToastProvider } from './src/context/ToastContext';
import store from './src/store';

function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ToastProvider>
          <StackNavigation />
        </ToastProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
