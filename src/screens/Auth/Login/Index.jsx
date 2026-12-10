import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import AuthDivider from '../../../components/AuthDivider/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const backgroundImage = require('../../../assets/background image.png');
const logoImage = require('../../../assets/logo.png');

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleLinkedInLogin = () => {
    // TODO: Connect LinkedIn OAuth flow
  };

  const handleSignIn = () => {
    // TODO: Connect email/password sign-in flow
  };

  const handleForgotPassword = () => {
    // TODO: Navigate to ForgotPassword screen when added
  };

  const handleSignUp = () => {
    navigation?.navigate?.('SignUp');
  };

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
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.headerContainer}>
              <Image
                source={logoImage}
                style={styles.logo}
                resizeMode="contain"
              />
              <Text style={styles.title}>Welcome Back!</Text>
              <Text style={styles.subtitle}>
                Sign in to continue to your account
              </Text>
            </View>

            <CustomButton
              title="Continue with LinkedIn"
              onPress={handleLinkedInLogin}
              leftIcon={
                <View style={styles.linkedinBadge}>
                  <Text style={styles.linkedinBadgeText}>in</Text>
                </View>
              }
            />

            <AuthDivider label="OR" />

            <CustomInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Mail size={wp(5)} color={COLORS.textPrimary} />}
            />

            <CustomInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry={!isPasswordVisible}
              autoCapitalize="none"
              leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
              rightIcon={
                isPasswordVisible ? (
                  <Eye size={wp(5)} color={COLORS.textPrimary} />
                ) : (
                  <EyeOff size={wp(5)} color={COLORS.textPrimary} />
                )
              }
              onRightIconPress={() => setIsPasswordVisible(prev => !prev)}
            />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleForgotPassword}
              style={styles.forgotPasswordBtn}
            >
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
            </TouchableOpacity>

            <CustomButton
              title="Sign In"
              onPress={handleSignIn}
              style={styles.signInButton}
            />

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don&apos;t have an account? </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={handleSignUp}>
                <Text style={styles.signUpText}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default LoginScreen;
