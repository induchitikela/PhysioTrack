import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { PatientHomeStack } from './PatientHomeStack';
import { ProgressScreen } from '../screens/ProgressScreen';
import { ResumeScreen } from '../screens/ResumeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { TabBarIcon } from '../components/TabBarIcon';

const Tab = createBottomTabNavigator();

const homeIcon = ({ focused }) => <TabBarIcon label="Home" focused={focused} />;
const progressIcon = ({ focused }) => (
  <TabBarIcon label="Progress" focused={focused} />
);
const resumeIcon = ({ focused }) => <TabBarIcon label="Resume" focused={focused} />;
const profileIcon = ({ focused }) => <TabBarIcon label="Profile" focused={focused} />;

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
        component={PatientHomeStack}
        options={{
          title: 'Home',
          tabBarIcon: homeIcon,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: 'Progress',
          tabBarIcon: progressIcon,
        }}
      />
      <Tab.Screen
        name="Resume"
        component={ResumeScreen}
        options={{
          title: 'Resume',
          tabBarIcon: resumeIcon,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: profileIcon,
        }}
      />
    </Tab.Navigator>
  );
}

