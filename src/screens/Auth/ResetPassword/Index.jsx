import React, { useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, EyeOff, Lock } from 'lucide-react-native';

import AuthHeroHeader from '../../../components/AuthHeroHeader/Index';
import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { clearPasswordResetState } from '../../../store/slices/authSlice';
import { resetPasswordSchema } from '../../../utils/authValidation';
import styles from './Style';

const INITIAL_VALUES = {
  newPassword: '',
  confirmPassword: '',
};

const ResetPasswordScreen = ({ navigation, route }) => {
  const newPasswordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const dispatch = useDispatch();
  const resetEmail = useSelector(state => state.auth.resetEmail);

  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const { values, errors, setFieldValue, handleBlur, validateAll, resetForm } =
    useAuthForm(resetPasswordSchema, INITIAL_VALUES);

  const resetToken = route?.params?.token;

  const handleGoBack = () => {
    navigation?.goBack?.();
  };

  const handleBackToLogin = () => {
    navigation?.navigate?.('Login');
  };

  const handleResetPassword = () => {
    setStatusMessage('');
    const result = validateAll();

    if (!result.success) {
      if (result.errors.newPassword) {
        newPasswordRef.current?.focus();
      } else if (result.errors.confirmPassword) {
        confirmPasswordRef.current?.focus();
      }
      return;
    }

    Keyboard.dismiss();
    resetForm();
    dispatch(clearPasswordResetState());
    setStatusMessage(
      resetToken
        ? 'Your password has been reset. You can now sign in with your new password.'
        : 'Password reset validation passed. You can now sign in with your new password.',
    );
    // TODO: Connect reset-password API using resetToken
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <AuthHeroHeader
        icon={<Lock size={wp(11)} color={COLORS.primary} />}
        title="Reset Password"
        subtitle={
          resetEmail
            ? `Enter a new password for ${resetEmail}.`
            : 'Enter your new password below.'
        }
        onBackPress={handleGoBack}
      />

      <View style={styles.formContainer}>
        <CustomInput
          ref={newPasswordRef}
          value={values.newPassword}
          onChangeText={text => {
            setStatusMessage('');
            setFieldValue('newPassword', text);
          }}
          onBlur={() => handleBlur('newPassword')}
          placeholder="New Password"
          secureTextEntry={!isNewPasswordVisible}
          autoCapitalize="none"
          textContentType="newPassword"
          autoComplete="password-new"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => confirmPasswordRef.current?.focus()}
          error={errors.newPassword}
          leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
          rightIcon={
            isNewPasswordVisible ? (
              <Eye size={wp(5)} color={COLORS.textPrimary} />
            ) : (
              <EyeOff size={wp(5)} color={COLORS.textPrimary} />
            )
          }
          onRightIconPress={() => setIsNewPasswordVisible(prev => !prev)}
        />

        <CustomInput
          ref={confirmPasswordRef}
          value={values.confirmPassword}
          onChangeText={text => {
            setStatusMessage('');
            setFieldValue('confirmPassword', text);
          }}
          onBlur={() => handleBlur('confirmPassword')}
          placeholder="Confirm Password"
          secureTextEntry={!isConfirmVisible}
          autoCapitalize="none"
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={handleResetPassword}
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

        <CustomButton
          title="Reset Password"
          onPress={handleResetPassword}
          style={styles.resetButton}
        />

        {statusMessage ? (
          <AppTouchable
            activeOpacity={0.7}
            onPress={handleBackToLogin}
            style={styles.backToLoginBtn}
          >
            <AppText style={styles.backToLoginText}>Back to Login</AppText>
          </AppTouchable>
        ) : null}
      </View>
    </AuthScreenContainer>
  );
};

export default ResetPasswordScreen;
