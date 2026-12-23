import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import SoundsScreen from '../screens/SoundsScreen';
import TimerScreen from '../screens/TimerScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ScenesScreen from '../screens/ScenesScreen';
import ProfileScreen from '../screens/ProfileScreen';

import colors from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,

        tabBarStyle: {
          height: 64,
          backgroundColor: colors.WHITE,
          borderTopColor: colors.BORDER,
          borderTopWidth: 1,
          elevation: 5,
          paddingTop: 6,
          paddingBottom: 6,
        },

        tabBarLabelStyle: {
          fontSize: 12,
        },

        tabBarIcon: ({ color, size, focused }) => {
          const icons = {
            Sounds: focused ? 'musical-notes' : 'musical-notes-outline',
            Timer: focused ? 'timer' : 'timer-outline',
            Favorites: focused ? 'heart' : 'heart-outline',
            Scenes: focused ? 'albums' : 'albums-outline',
            Profile: focused ? 'person' : 'person-outline',
          };

          return (
            <Ionicons
              name={icons[route.name]}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Sounds"
        component={SoundsScreen}
        options={{ title: 'Звуки' }}
      />

      <Tab.Screen
        name="Timer"
        component={TimerScreen}
        options={{ title: 'Таймер' }}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: 'Избранное' }}
      />

      <Tab.Screen
        name="Scenes"
        component={ScenesScreen}
        options={{ title: 'Сцены' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Профиль' }}
      />
    </Tab.Navigator>
  );
}