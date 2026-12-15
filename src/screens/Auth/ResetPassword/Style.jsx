import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  RADIUS,
  SPACING,
  hp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: hp(1.5),
    paddingBottom: hp(5),
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  statusBanner: {
    width: '100%',
    backgroundColor: COLORS.successLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
    marginTop: hp(0.6),
  },
  statusBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.success,
    textAlign: 'center',
    lineHeight: hp(2.4),
  },
  errorBanner: {
    width: '100%',
    backgroundColor: COLORS.errorLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
    marginTop: hp(0.6),
  },
  errorBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.error,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: hp(1.8),
    marginBottom: hp(2),
  },
  backToLoginBtn: {
    paddingVertical: hp(0.6),
  },
  backToLoginText: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default styles;
