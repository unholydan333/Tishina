import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';

import StackNavigator, {
  navigationRef,
} from './navigation/StackNavigator';

import colors from './constants/colors';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
    primary: colors.PRIMARY,
    text: colors.TEXT,
    card: colors.WHITE,
    border: colors.BORDER,
  },
};

export default function App() {
  return (
    <NavigationContainer
      ref={navigationRef}
      theme={MyTheme}
    >
      <StackNavigator />
    </NavigationContainer>
  );
}