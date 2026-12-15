import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, NativeModules, Platform, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck } from 'lucide-react-native';

import AuthHeroHeader from '../../../components/AuthHeroHeader/Index';
import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import OtpCodeField from '../../../components/OtpCodeField/Index';
import { COLORS, wp } from '../../../constants/Display';
import { getApiErrorMessage } from '../../../services/api/client';
import { forgotPassword, verifyOtp } from '../../../services/auth/authApi';
import { setOtpVerified } from '../../../store/slices/authSlice';
import { otpSchema, validateWithSchema } from '../../../utils/authValidation';
import styles from './Style';

const RESEND_SECONDS = 30;
const OTP_DIGITS = 6;

const OtpVerificationScreen = ({ navigation }) => {
  const otpRef = useRef(null);
  const dispatch = useDispatch();

  const resetEmail = useSelector(state => state.auth.resetEmail);

  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(RESEND_SECONDS);
  const [resendMessage, setResendMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Auto-read SMS OTP on Android when react-native-otp-verify native module is linked
  useEffect(() => {
    if (Platform.OS !== 'android' || !NativeModules.OtpVerify) {
      return undefined;
    }

    let otpVerifyModule = null;
    try {
      otpVerifyModule = require('react-native-otp-verify');
      otpVerifyModule.startOtpListener(message => {
        const match = /(\d{6})/.exec(message || '');
        if (match && match[1]) {
          const detectedCode = match[1];
          setOtp(detectedCode);
          setError('');
          otpRef.current?.setValue?.(detectedCode);
        }
      });
    } catch {
      // Safe fallback when SMS Retriever is unavailable on the device
    }

    return () => {
      try {
        otpVerifyModule?.removeListener?.();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  useEffect(() => {
    if (resendTimer <= 0) {
      return undefined;
    }

    const timer = setInterval(() => {
      setResendTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimer]);

  const handleGoBack = () => {
    navigation?.goBack?.();
  };

  const handleOtpChange = text => {
    setOtp(text);
    if (error) {
      setError('');
    }
    if (resendMessage) {
      setResendMessage('');
    }
  };

  const handleVerifyCode = async () => {
    setResendMessage('');
    const validation = validateWithSchema(otpSchema, { otp });

    if (!validation.success) {
      setError(validation.errors.otp);
      otpRef.current?.focus?.();
      return;
    }

    Keyboard.dismiss();
    setError('');
    setIsSubmitting(true);
    try {
      const response = await verifyOtp({ email: resetEmail, otp: validation.data.otp });
      dispatch(setOtpVerified({ verified: true, resetToken: response.reset_token }));
      navigation?.navigate?.('ResetPassword');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
      otpRef.current?.focus?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    if (resendTimer > 0 || !resetEmail) {
      return;
    }

    setError('');
    setIsResending(true);
    try {
      await forgotPassword({ email: resetEmail });
      setOtp('');
      otpRef.current?.clear?.();
      setResendTimer(RESEND_SECONDS);
      setResendMessage(`A new verification code was sent to ${resetEmail}.`);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <AuthHeroHeader
        icon={<ShieldCheck size={wp(11)} color={COLORS.primary} />}
        title="Verify Code"
        subtitle="Enter the 6-digit verification code sent to:"
        onBackPress={handleGoBack}
      />

      <View style={styles.contentContainer}>
        <View style={styles.emailBadge}>
          <AppText style={styles.emailText} numberOfLines={1}>
            {resetEmail || 'No email selected'}
          </AppText>
        </View>

        <OtpCodeField
          ref={otpRef}
          numberOfDigits={OTP_DIGITS}
          onTextChange={handleOtpChange}
          onFilled={handleOtpChange}
          error={error}
          style={styles.otpWrapper}
        />

        {resendMessage ? (
          <View style={styles.statusBanner}>
            <AppText style={styles.statusBannerText}>{resendMessage}</AppText>
          </View>
        ) : null}

        <CustomButton
          title="Verify Code"
          onPress={handleVerifyCode}
          loading={isSubmitting}
          style={styles.verifyButton}
        />

        <View style={styles.resendRow}>
          <AppText style={styles.resendPrompt}>Didn&apos;t receive the code? </AppText>
          <AppTouchable
            activeOpacity={0.7}
            onPress={handleResendCode}
            disabled={resendTimer > 0 || isResending}
          >
            <AppText
              style={[
                styles.resendLink,
                (resendTimer > 0 || isResending) && styles.resendLinkDisabled,
              ]}
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
            </AppText>
          </AppTouchable>
        </View>
      </View>
    </AuthScreenContainer>
  );
};

export default OtpVerificationScreen;
