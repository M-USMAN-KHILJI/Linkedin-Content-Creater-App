import React, { useEffect } from 'react';
import {
  View,
  Image,
  ImageBackground,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import AppText from '../../components/common/AppText/Index';
import { COLORS } from '../../constants/Display';
import styles from './Style';

const backgroundImage = require('../../assets/background image.png');
const logoImage = require('../../assets/logo.png');

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation?.replace?.('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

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
        <AppText style={styles.appName}>YourApp</AppText>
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
