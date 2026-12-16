import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from './src/components/ErrorBoundary';
import { PaperIcon } from './src/components/PaperIcon';
import { PracticeProvider } from './src/context/PracticeContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { theme } from './src/theme';

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme} settings={{ icon: (props) => <PaperIcon {...props} /> }}>
        <ErrorBoundary title="The app crashed">
          <PracticeProvider>
            <StatusBar style="dark" />
            <RootNavigator />
          </PracticeProvider>
        </ErrorBoundary>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
