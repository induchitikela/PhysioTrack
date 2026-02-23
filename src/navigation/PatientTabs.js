import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { PatientHomeScreen } from '../screens/PatientHomeScreen';
import { ProgressScreen } from '../screens/ProgressScreen';
import { ResumeScreen } from '../screens/ResumeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { TabBarIcon } from '../components/TabBarIcon';

const Tab = createBottomTabNavigator();

export function PatientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 8,
          height: 64,
        },
      }}
    >
      <Tab.Screen
        name="PatientHome"
        component={PatientHomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon label="Home" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: 'Progress',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon label="Progress" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Resume"
        component={ResumeScreen}
        options={{
          title: 'Resume',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon label="Resume" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon label="Profile" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

