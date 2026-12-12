import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  RADIUS,
  SPACING,
  hp,
  wp,
} from '../../constants/Display';

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: SPACING.vSm,
  },
  otpContainer: {
    width: '100%',
    justifyContent: 'space-between',
    gap: wp(1.5),
  },
  pinCodeContainer: {
    flex: 1,
    maxWidth: wp(13),
    height: hp(6.6),
    backgroundColor: COLORS.inputBg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
  },
  focusedPinCodeContainer: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  filledPinCodeContainer: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  pinCodeContainerError: {
    borderColor: COLORS.error,
  },
  pinCodeText: {
    fontSize: FONT_SIZE.xl,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  focusStick: {
    backgroundColor: COLORS.primary,
    height: hp(2.8),
  },
  errorText: {
    marginTop: hp(0.8),
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.error,
    textAlign: 'center',
  },
});

export default styles;
