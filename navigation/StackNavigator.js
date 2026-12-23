
import React from 'react';
import { Pressable } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import LoginScreen from '../screens/LoginScreen';
import SoundDetailsScreen from '../screens/SoundDetailsScreen';
import MainTabNavigator from './MainTabNavigator';

import colors from '../constants/colors';

const Stack = createNativeStackNavigator();

export default function StackNavigator({ signedIn }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: {
          backgroundColor: colors.BACKGROUND,
        },
      }}
    >
      {!signedIn ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
      />

      <Stack.Screen
        name="SoundDetails"
        component={SoundDetailsScreen}
        options={({ navigation }) => ({
          headerShown: true,
          title: 'Звук',
          headerStyle: {
            backgroundColor: colors.BACKGROUND,
          },
          headerTintColor: colors.PRIMARY,
          headerShadowVisible: false,
          headerBackVisible: false,

          headerLeft: () => (
            <Pressable
              onPress={() => navigation.goBack()}
              style={{ paddingRight: 15 }}
            >
              <Ionicons
                name="arrow-back"
                size={24}
                color={colors.PRIMARY}
              />
            </Pressable>
          ),
        })}
      />
        </>
      )}
    </Stack.Navigator>
  );
}
