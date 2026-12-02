import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarIcon: () => null,
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'O meni',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Več o meni',
        }}
      />
    </Tabs>
  );
}