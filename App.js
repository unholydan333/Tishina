import React, { useEffect } from 'react';
import { useAuthStore } from './store/useAuthStore';
import { useSoundStore } from './store/useSoundStore';
import { usePlayerStore } from './store/usePlayerStore';
import { useSceneStore } from './store/useSceneStore';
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
  const user = useAuthStore((state) => state.user);
  const userId = user === undefined ? undefined : user?.$id ?? null;

  useEffect(() => {
    useAuthStore.getState().check();
  }, []);

  useEffect(() => {
    if (userId) useSoundStore.getState().loadFavorites();
    if (userId === null) {
      useSoundStore.setState({ favoriteIds: [] });
      useSceneStore.getState().reset();
      usePlayerStore.getState().stop();
    }
  }, [userId]);

  if (userId === undefined) return null;

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={MyTheme}
    >
      <StackNavigator signedIn={!!userId} />
    </NavigationContainer>
  );
}