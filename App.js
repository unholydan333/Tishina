import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { useSoundStore } from './store/useSoundStore';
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
  // undefined — сессия ещё проверяется
  const [userId, setUserId] = useState(undefined);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user.id ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (userId) useSoundStore.getState().loadFavorites();
    if (userId === null) {
      useSoundStore.setState({ favoriteIds: [] });
      useSceneStore.getState().reset();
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