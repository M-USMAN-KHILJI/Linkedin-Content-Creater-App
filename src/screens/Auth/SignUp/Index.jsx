import React, { useRef, useState } from 'react';
import { View, Image, Keyboard } from 'react-native';
import { Linking } from 'react-native';
import { useDispatch } from 'react-redux';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';

import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import AuthDivider from '../../../components/AuthDivider/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { getApiErrorMessage } from '../../../services/api/client';
import { signup } from '../../../services/auth/authApi';
import { getLinkedInAuthUrl } from '../../../services/linkedin/linkedinAuthApi';
import { useToast } from '../../../context/ToastContext';
import { setSession } from '../../../store/slices/sessionSlice';
import { updateProfile } from '../../../store/slices/userSlice';
import { signUpSchema } from '../../../utils/authValidation';
import styles from './Style';

const logoImage = require('../../../assets/logo.png');

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const SignUpScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { values, errors, setFieldValue, handleBlur, validateAll } =
    useAuthForm(signUpSchema, INITIAL_VALUES);

  const handleLinkedInSignUp = async () => {
    Keyboard.dismiss();
    try {
      const { authorization_url } = await getLinkedInAuthUrl();
      await Linking.openURL(authorization_url);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  const handleCreateAccount = async () => {
    setStatusMessage('');
    setFormError('');
    const result = validateAll();

    if (!result.success) {
      if (result.errors.fullName) {
        fullNameRef.current?.focus();
      } else if (result.errors.email) {
        emailRef.current?.focus();
      } else if (result.errors.password) {
        passwordRef.current?.focus();
      } else if (result.errors.confirmPassword) {
        confirmPasswordRef.current?.focus();
      }
      return;
    }

    Keyboard.dismiss();
    setIsSubmitting(true);
    try {
      const response = await signup({
        fullName: result.data.fullName,
        email: result.data.email,
        password: result.data.password,
      });
      showToast(
        response?.message ||
          `Activate your account through the link we sent to ${result.data.email}`,
        'info',
      );
      navigation?.replace?.('Login');
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = () => {
    navigation?.navigate?.('Login');
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <View style={styles.headerContainer}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <AppText style={styles.title}>Create Your Account</AppText>
        <AppText style={styles.subtitle}>Get started with your details</AppText>
      </View>

      <CustomButton
        title="Continue with LinkedIn"
        onPress={handleLinkedInSignUp}
        leftIcon={
          <View style={styles.linkedinBadge}>
            <AppText style={styles.linkedinBadgeText}>in</AppText>
          </View>
        }
      />

      <AuthDivider label="OR" />

      <CustomInput
        ref={fullNameRef}
        value={values.fullName}
        onChangeText={text => {
          setStatusMessage('');
          setFieldValue('fullName', text);
        }}
        onBlur={() => handleBlur('fullName')}
        placeholder="Full name"
        autoCapitalize="words"
        textContentType="name"
        autoComplete="name"
        returnKeyType="next"
        blurOnSubmit={false}
        onSubmitEditing={() => emailRef.current?.focus()}
        error={errors.fullName}
        leftIcon={<User size={wp(5)} color={COLORS.textPrimary} />}
      />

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
        placeholder="Create password"
        secureTextEntry={!isPasswordVisible}
        autoCapitalize="none"
        textContentType="newPassword"
        autoComplete="password-new"
        returnKeyType="next"
        blurOnSubmit={false}
        onSubmitEditing={() => confirmPasswordRef.current?.focus()}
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

      <CustomInput
        ref={confirmPasswordRef}
        value={values.confirmPassword}
        onChangeText={text => {
          setStatusMessage('');
          setFieldValue('confirmPassword', text);
        }}
        onBlur={() => handleBlur('confirmPassword')}
        placeholder="Confirm password"
        secureTextEntry={!isConfirmVisible}
        autoCapitalize="none"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleCreateAccount}
        error={errors.confirmPassword}
        leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
        rightIcon={
          isConfirmVisible ? (
            <Eye size={wp(5)} color={COLORS.textPrimary} />
          ) : (
            <EyeOff size={wp(5)} color={COLORS.textPrimary} />
          )
        }
        onRightIconPress={() => setIsConfirmVisible(prev => !prev)}
      />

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
        title="Create Account"
        onPress={handleCreateAccount}
        loading={isSubmitting}
        style={styles.createAccountButton}
      />

      <View style={styles.footerContainer}>
        <AppText style={styles.footerText}>Already have an account? </AppText>
        <AppTouchable activeOpacity={0.7} onPress={handleSignIn}>
          <AppText style={styles.signInText}>Sign In</AppText>
        </AppTouchable>
      </View>
    </AuthScreenContainer>
  );
};

export default SignUpScreen;
