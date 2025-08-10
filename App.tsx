/**
 * AI Image Tools App
 * AI图像工具移动应用
 *
 * @format
 */

import React from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor="white"
      />
      <AppNavigator />
    </>
  );
}

export default App;
