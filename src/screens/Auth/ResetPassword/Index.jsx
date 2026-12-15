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
import { getApiErrorMessage } from '../../../services/api/client';
import { resetPassword } from '../../../services/auth/authApi';
import { clearPasswordResetState } from '../../../store/slices/authSlice';
import { resetPasswordSchema } from '../../../utils/authValidation';
import styles from './Style';

const INITIAL_VALUES = {
  newPassword: '',
  confirmPassword: '',
};

const ResetPasswordScreen = ({ navigation }) => {
  const newPasswordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const dispatch = useDispatch();
  const resetEmail = useSelector(state => state.auth.resetEmail);
  const resetToken = useSelector(state => state.auth.resetToken);

  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { values, errors, setFieldValue, handleBlur, validateAll, resetForm } =
    useAuthForm(resetPasswordSchema, INITIAL_VALUES);

    const handleGoBack = () => {
    navigation?.goBack?.();
  };

  const handleBackToLogin = () => {
    navigation?.navigate?.('Login');
  };

  const handleResetPassword = async () => {
    setStatusMessage('');
    setFormError('');
    const result = validateAll();

    if (!result.success) {
      if (result.errors.newPassword) {
        newPasswordRef.current?.focus();
      } else if (result.errors.confirmPassword) {
        confirmPasswordRef.current?.focus();
      }
      return;
    }

    if (!resetToken) {
      setFormError('Your verification has expired. Please request a new code.');
      return;
    }

    Keyboard.dismiss();
    setIsSubmitting(true);
    try {
      await resetPassword({ resetToken, newPassword: result.data.newPassword });
      resetForm();
      dispatch(clearPasswordResetState());
      setStatusMessage(
        'Your password has been reset. You can now sign in with your new password.',
      );
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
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

        {formError ? (
          <View style={styles.errorBanner}>
            <AppText style={styles.errorBannerText}>{formError}</AppText>
          </View>
        ) : null}

        <CustomButton
          title="Reset Password"
          onPress={handleResetPassword}
          loading={isSubmitting}
          disabled={Boolean(statusMessage)}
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
