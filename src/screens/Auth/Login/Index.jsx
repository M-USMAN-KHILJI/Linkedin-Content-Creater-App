import React, { useRef, useState } from 'react';
import { View, Image, Keyboard } from 'react-native';
import { Linking } from 'react-native';
import { useDispatch } from 'react-redux';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { Mail, Lock, Eye, EyeOff, Check } from 'lucide-react-native';

import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import AuthDivider from '../../../components/AuthDivider/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { getApiErrorMessage } from '../../../services/api/client';
import { setAdminToken } from '../../../services/admin/adminApi';
import { login } from '../../../services/auth/authApi';
import { getLinkedInAuthUrl } from '../../../services/linkedin/linkedinAuthApi';
import { useToast } from '../../../context/ToastContext';
import { setSession } from '../../../store/slices/sessionSlice';
import { updateProfile } from '../../../store/slices/userSlice';
import { loginSchema } from '../../../utils/authValidation';
import {
  clearPersistedSession,
  savePersistedSession,
} from '../../../utils/persistedSession';
import styles from './Style';

const logoImage = require('../../../assets/logo.png');

const INITIAL_VALUES = {
  email: '',
  password: '',
};

const LoginScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const { values, errors, setFieldValue, handleBlur, validateAll } =
    useAuthForm(loginSchema, INITIAL_VALUES);

  const handleLinkedInLogin = async () => {
    Keyboard.dismiss();
    try {
      const { authorization_url } = await getLinkedInAuthUrl();
      await Linking.openURL(authorization_url);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  const handleSignIn = async () => {
    setStatusMessage('');
    setFormError('');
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
    setIsSubmitting(true);
    try {
      const response = await login({
        email: result.data.email,
        password: result.data.password,
      });
      if (response.is_admin) {
        // Not a user session: it is never remembered and opens only this screen.
        setAdminToken(response.access_token);
        navigation?.replace?.('AdminPanel');
        return;
      }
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

      if (rememberMe) {
        await savePersistedSession({
          accessToken: response.access_token,
          refreshToken: response.refresh_token,
          user: response.user,
        });
      } else {
        await clearPersistedSession();
      }

      showToast('Login successfully!', 'success');
      navigation?.replace?.('MainTabs');
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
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
        <AppText style={styles.title}>Welcome Back!</AppText>
        <AppText style={styles.subtitle}>
          Sign in to continue to your account
        </AppText>
      </View>

      <CustomButton
        title="Continue with LinkedIn"
        onPress={handleLinkedInLogin}
        leftIcon={
          <View style={styles.linkedinBadge}>
            <AppText style={styles.linkedinBadgeText}>in</AppText>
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

      <View style={styles.optionsRow}>
        <AppTouchable
          activeOpacity={0.7}
          onPress={() => setRememberMe(prev => !prev)}
          style={styles.rememberMeRow}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: rememberMe }}
        >
          <View
            style={[
              styles.rememberMeBox,
              rememberMe && styles.rememberMeBoxChecked,
            ]}
          >
            {rememberMe ? <Check size={wp(3.4)} color={COLORS.white} /> : null}
          </View>
          <AppText style={styles.rememberMeText}>Remember Me</AppText>
        </AppTouchable>

        <AppTouchable
          activeOpacity={0.7}
          onPress={handleForgotPassword}
          style={styles.forgotPasswordBtn}
        >
          <AppText style={styles.forgotPasswordText}>Forgot password?</AppText>
        </AppTouchable>
      </View>

      {statusMessage ? (
        <View style={styles.statusBanner}>
          <AppText style={styles.statusBannerText}>{statusMessage}</AppText>
        </View>
      ) : null}

      {formError ? (
        <View style={styles.errorBanner}>
          <AppText style={styles.errorBannerText}>{formError}</AppText>
        </View>
      ) : null}

      <CustomButton
        title="Sign In"
        onPress={handleSignIn}
        loading={isSubmitting}
        style={styles.signInButton}
      />

      <View style={styles.footerContainer}>
        <AppText style={styles.footerText}>Don&apos;t have an account? </AppText>
        <AppTouchable activeOpacity={0.7} onPress={handleSignUp}>
          <AppText style={styles.signUpText}>Sign Up</AppText>
        </AppTouchable>
      </View>
    </AuthScreenContainer>
  );
};

export default LoginScreen;
