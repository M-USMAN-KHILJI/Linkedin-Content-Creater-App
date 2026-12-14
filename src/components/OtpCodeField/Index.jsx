import React, { forwardRef } from 'react';
import { View } from 'react-native';
import AppText from '../common/AppText/Index';
import { OtpInput } from 'react-native-otp-entry';
import { COLORS } from '../../constants/Display';
import styles from './Style';

/**
 * Reusable 6-digit OTP input wrapper styled with app design tokens
 * and inline validation error support.
 */
const OtpCodeField = forwardRef(
  (
    {
      numberOfDigits = 6,
      onTextChange,
      onFilled,
      error = '',
      autoFocus = true,
      disabled = false,
      style,
    },
    ref,
  ) => {
    const pinContainerStyle = error
      ? [styles.pinCodeContainer, styles.pinCodeContainerError]
      : styles.pinCodeContainer;

    return (
      <View style={[styles.wrapper, style]}>
        <OtpInput
          ref={ref}
          numberOfDigits={numberOfDigits}
          type="numeric"
          autoFocus={autoFocus}
          disabled={disabled}
          focusColor={error ? COLORS.error : COLORS.primary}
          onTextChange={onTextChange}
          onFilled={onFilled}
          theme={{
            containerStyle: styles.otpContainer,
            pinCodeContainerStyle: pinContainerStyle,
            focusedPinCodeContainerStyle: error
              ? styles.pinCodeContainerError
              : styles.focusedPinCodeContainer,
            filledPinCodeContainerStyle: error
              ? styles.pinCodeContainerError
              : styles.filledPinCodeContainer,
            pinCodeTextStyle: styles.pinCodeText,
            focusStickStyle: styles.focusStick,
          }}
        />
        {error ? <AppText style={styles.errorText}>{error}</AppText> : null}
      </View>
    );
  },
);

OtpCodeField.displayName = 'OtpCodeField';

export default OtpCodeField;
