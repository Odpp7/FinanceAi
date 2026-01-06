import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import TabsLayout from './(tabs)/_layout';

export default function App() {
  return (
    <Stack>
      <StatusBar style="auto" />
      <TabsLayout />
    </Stack>
  );
}