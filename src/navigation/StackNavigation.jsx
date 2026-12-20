import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useToast } from '../context/ToastContext';
import {
  exchangeLinkedInCode,
  getLinkedInStatus,
} from '../services/linkedin/linkedinAuthApi';
import { setSession } from '../store/slices/sessionSlice';
import { setLinkedInAccount } from '../store/slices/linkedinSlice';
import { updateProfile } from '../store/slices/userSlice';
import { getApiErrorMessage } from '../services/api/client';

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
  const navigationRef = useNavigationContainerRef();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const isAuthenticated = useSelector(state => state.session.isAuthenticated);

  // Replaces the LinkedIn mock/placeholder data with whatever is really
  // stored for this user (see GET /linkedin/me), covering every path that
  // leads to an authenticated session: normal login, LinkedIn login, and a
  // restored "Remember Me" session.
  useEffect(() => {
    if (!isAuthenticated) return;

    getLinkedInStatus()
      .then(status => {
        dispatch(
          setLinkedInAccount({
            connected: status.connected,
            name: status.name,
            email: status.email,
            profilePicture: status.profile_picture,
          }),
        );
      })
      .catch(() => {
        // Non-fatal: the LinkedIn card just keeps showing "not connected".
      });
  }, [isAuthenticated, dispatch]);

  useEffect(() => {
    const handleDeepLink = async url => {
      if (!url) return;
      if (url.startsWith('linkedinapp://login')) {
        if (navigationRef.isReady()) {
          navigationRef.navigate('Login');
        }
        if (url.includes('activated=1')) {
          showToast('Your account is activated!', 'success');
        }
        return;
      }

      if (url.startsWith('linkedinapp://linkedin-callback')) {
        const queryString = url.split('?')[1] || '';
        const params = new URLSearchParams(queryString);
        const error = params.get('error');
        const code = params.get('code');

        if (error) {
          showToast(decodeURIComponent(error), 'error');
          return;
        }
        if (code) {
          try {
            const response = await exchangeLinkedInCode(code);
            dispatch(
              setSession({
                accessToken: response.access_token,
                refreshToken: response.refresh_token,
              }),
            );
            dispatch(
              updateProfile({
                name: response.user.name,
                email: response.user.email,
                avatarUri: response.user.avatar_url || null,
              }),
            );
            try {
              const status = await getLinkedInStatus();
              dispatch(
                setLinkedInAccount({
                  connected: status.connected,
                  name: status.name,
                  email: status.email,
                  profilePicture: status.profile_picture,
                }),
              );
            } catch (statusErr) {
              // Non-fatal: the LinkedIn card just keeps its previous state.
            }
            showToast('LinkedIn connected successfully!', 'success');
            // Note: this deep link also fires for "Continue with LinkedIn" on
            // the Login screen, where it doubles as the sign-in confirmation.
            if (navigationRef.isReady()) {
              navigationRef.reset({
                index: 0,
                routes: [{ name: 'MainTabs' }],
              });
            }
          } catch (err) {
            showToast(getApiErrorMessage(err), 'error');
          }
        }
      }
    };

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', event => {
      handleDeepLink(event.url);
    });

    return () => subscription.remove();
  }, [navigationRef, dispatch, showToast]);

  return (
    <NavigationContainer ref={navigationRef}>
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
