import React, { useEffect } from 'react';
import {
  View,
  Image,
  ImageBackground,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useDispatch } from 'react-redux';
import AppText from '../../components/common/AppText/Index';
import { COLORS } from '../../constants/Display';
import { setSession } from '../../store/slices/sessionSlice';
import { updateProfile } from '../../store/slices/userSlice';
import { loadPersistedSession } from '../../utils/persistedSession';
import styles from './Style';

const backgroundImage = require('../../assets/background image.png');
const logoImage = require('../../assets/logo.png');

const MIN_SPLASH_MS = 2000;

const SplashScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    let isCancelled = false;
    const startedAt = Date.now();

    const resolveDestination = async () => {
      const persisted = await loadPersistedSession();

      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(MIN_SPLASH_MS - elapsed, 0);
      await new Promise(resolve => setTimeout(resolve, remaining));
      if (isCancelled) {
        return;
      }

      if (persisted?.accessToken && persisted?.refreshToken) {
        dispatch(
          setSession({
            accessToken: persisted.accessToken,
            refreshToken: persisted.refreshToken,
          }),
        );
        dispatch(
          updateProfile({
            name: persisted.user?.name,
            email: persisted.user?.email,
            avatarUri: persisted.user?.avatar_url || null,
          }),
        );
        navigation?.replace?.('MainTabs');
      } else {
        navigation?.replace?.('Login');
      }
    };

    resolveDestination();

    return () => {
      isCancelled = true;
    };
  }, [navigation, dispatch]);

  return (
    <ImageBackground
      source={backgroundImage}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />
      <View style={styles.container}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <AppText style={styles.appName}>Mavrick</AppText>
        <AppText style={styles.tagline}>Smart. Simple. Together.</AppText>

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <AppText style={styles.loadingText}>Loading...</AppText>
        </View>
      </View>
    </ImageBackground>
  );
};

export default SplashScreen;
