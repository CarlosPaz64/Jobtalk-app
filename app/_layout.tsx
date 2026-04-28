/* Definición de las rutas de la app */
// @ts-ignore
import '../global.css';
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { QueryProvider } from '../src/presentation/providers/QueryProvider';
import { AuthProvider } from '../src/presentation/providers/AuthProvider';


export default function RootLayout() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(app)" />
        </Stack>
        <StatusBar style="auto" />
        <Toast />
      </AuthProvider>
    </QueryProvider>
  );
}