import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/Splash Screen/index';
import LoginScreen from '../screens/Auth/Login/Index';
import SignUpScreen from '../screens/Auth/SignUp/Index';
import ForgotPasswordScreen from '../screens/Auth/ForgotPassword/Index';
import OtpVerificationScreen from '../screens/Auth/OtpVerification/Index';
import ResetPasswordScreen from '../screens/Auth/ResetPassword/Index';
import PostDetailScreen from '../screens/Main/PostDetail/Index';
import NotificationHistoryScreen from '../screens/Main/NotificationHistory/Index';
import ProfileDetailScreen from '../screens/Main/ProfileDetail/Index';
import ChangePasswordScreen from '../screens/Main/ChangePassword/Index';
import ButtenNavigation from './ButtenNavigation';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen
          name="OtpVerification"
          component={OtpVerificationScreen}
        />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="MainTabs" component={ButtenNavigation} />
        <Stack.Screen name="ProfileDetail" component={ProfileDetailScreen} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
        <Stack.Screen name="PostDetail" component={PostDetailScreen} />
        <Stack.Screen
          name="NotificationHistory"
          component={NotificationHistoryScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigation;
