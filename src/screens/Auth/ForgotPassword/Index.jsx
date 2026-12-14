import React, { useRef } from 'react';
import { View, Keyboard } from 'react-native';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import AppText from '../../../components/common/AppText/Index';
import { useDispatch } from 'react-redux';
import { Lock, Mail } from 'lucide-react-native';

import AuthHeroHeader from '../../../components/AuthHeroHeader/Index';
import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { setResetEmail } from '../../../store/slices/authSlice';
import { forgotPasswordSchema } from '../../../utils/authValidation';
import styles from './Style';

const INITIAL_VALUES = {
  email: '',
};

const ForgotPasswordScreen = ({ navigation }) => {
  const emailRef = useRef(null);
  const dispatch = useDispatch();

  const { values, errors, setFieldValue, handleBlur, validateAll } =
    useAuthForm(forgotPasswordSchema, INITIAL_VALUES);

  const handleSendCode = () => {
    const result = validateAll();

    if (!result.success) {
      emailRef.current?.focus();
      return;
    }

    Keyboard.dismiss();
    dispatch(setResetEmail(result.data.email));
    navigation?.navigate?.('OtpVerification');
    // TODO: Connect send-OTP API
  };

  const handleBackToLogin = () => {
    navigation?.goBack?.();
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <AuthHeroHeader
        icon={<Lock size={wp(11)} color={COLORS.primary} />}
        title="Forgot Password?"
        subtitle="Enter your email address and we'll send you a verification code to reset your password."
        onBackPress={handleBackToLogin}
      />

      <View style={styles.contentContainer}>
        <CustomInput
          ref={emailRef}
          value={values.email}
          onChangeText={text => setFieldValue('email', text)}
          onBlur={() => handleBlur('email')}
          placeholder="Email address"
          keyboardType="email-address"
          autoCapitalize="none"
          textContentType="emailAddress"
          autoComplete="email"
          returnKeyType="done"
          onSubmitEditing={handleSendCode}
          error={errors.email}
          leftIcon={<Mail size={wp(5)} color={COLORS.textPrimary} />}
        />

        <CustomButton
          title="Send Code"
          onPress={handleSendCode}
          style={styles.sendButton}
        />

        <AppTouchable
          activeOpacity={0.7}
          onPress={handleBackToLogin}
          style={styles.backToLoginBtn}
        >
          <AppText style={styles.backToLoginText}>Back to Login</AppText>
        </AppTouchable>
      </View>
    </AuthScreenContainer>
  );
};

export default ForgotPasswordScreen;
