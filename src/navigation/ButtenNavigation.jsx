import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FileText, Home, PlusCircle, User } from 'lucide-react-native';

import DashboardScreen from '../screens/Main/Dashboard/Index';
import CreatePostScreen from '../screens/Main/CreatePost/Index';
import PostsScreen from '../screens/Main/Posts/Index';
import ProfileScreen from '../screens/Main/Profile/Index';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  hp,
  wp,
} from '../constants/Display';

const Tab = createBottomTabNavigator();

const renderHomeIcon = ({ color, size }) => (
  <Home size={size} color={color} />
);
const renderCreateIcon = ({ color, size }) => (
  <PlusCircle size={size + wp(0.8)} color={color} />
);
const renderPostsIcon = ({ color, size }) => (
  <FileText size={size} color={color} />
);
const renderProfileIcon = ({ color, size }) => (
  <User size={size} color={color} />
);

const ButtenNavigation = () => {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, hp(1));

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.placeholder,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: [
          styles.tabBar,
          {
            height: hp(7.2) + bottomInset,
            paddingBottom: bottomInset,
          },
        ],
      }}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="Create"
        component={CreatePostScreen}
        options={{
          tabBarLabel: 'Create',
          tabBarIcon: renderCreateIcon,
        }}
      />
      <Tab.Screen
        name="Posts"
        component={PostsScreen}
        options={{
          tabBarLabel: 'Posts',
          tabBarIcon: renderPostsIcon,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: renderProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: hp(0.8),
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  tabLabel: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
  },
});

export default ButtenNavigation;
