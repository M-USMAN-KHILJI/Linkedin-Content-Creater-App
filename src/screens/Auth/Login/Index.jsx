import React, { useRef, useState } from 'react';
import { View, Text, Image, TouchableOpacity, Keyboard } from 'react-native';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import AuthDivider from '../../../components/AuthDivider/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { loginSchema } from '../../../utils/authValidation';
import styles from './Style';

const logoImage = require('../../../assets/logo.png');

const INITIAL_VALUES = {
  email: '',
  password: '',
};

const LoginScreen = ({ navigation }) => {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const { values, errors, setFieldValue, handleBlur, validateAll } =
    useAuthForm(loginSchema, INITIAL_VALUES);

  const handleLinkedInLogin = () => {
    Keyboard.dismiss();
    // TODO: Connect LinkedIn OAuth flow (note: app sign-in is separate from LinkedIn publishing auth)
  };

  const handleSignIn = () => {
    setStatusMessage('');
    const result = validateAll();

    if (!result.success) {
      if (result.errors.email) {
        emailRef.current?.focus();
      } else if (result.errors.password) {
        passwordRef.current?.focus();
      }
      return;
    }

    Keyboard.dismiss();
    setStatusMessage(`Signed in validation passed for ${result.data.email}`);
    navigation?.replace?.('MainTabs');
    // TODO: Connect email/password sign-in API
  };

  const handleForgotPassword = () => {
    navigation?.navigate?.('ForgotPassword');
  };

  const handleSignUp = () => {
    navigation?.navigate?.('SignUp');
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <View style={styles.headerContainer}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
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
        ref={emailRef}
        value={values.email}
        onChangeText={text => {
          setStatusMessage('');
          setFieldValue('email', text);
        }}
        onBlur={() => handleBlur('email')}
        placeholder="Email address"
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
        autoComplete="email"
        returnKeyType="next"
        blurOnSubmit={false}
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={errors.email}
        leftIcon={<Mail size={wp(5)} color={COLORS.textPrimary} />}
      />

      <CustomInput
        ref={passwordRef}
        value={values.password}
        onChangeText={text => {
          setStatusMessage('');
          setFieldValue('password', text);
        }}
        onBlur={() => handleBlur('password')}
        placeholder="Password"
        secureTextEntry={!isPasswordVisible}
        autoCapitalize="none"
        textContentType="password"
        autoComplete="password"
        returnKeyType="done"
        onSubmitEditing={handleSignIn}
        error={errors.password}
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

      {statusMessage ? (
        <View style={styles.statusBanner}>
          <Text style={styles.statusBannerText}>{statusMessage}</Text>
        </View>
      ) : null}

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
    </AuthScreenContainer>
  );
};

export default LoginScreen;
