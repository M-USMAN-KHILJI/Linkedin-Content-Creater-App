import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  RADIUS,
  SPACING,
  hp,
  wp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  scrollContent: {
    justifyContent: 'center',
    paddingTop: hp(3),
    paddingBottom: hp(5),
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: hp(3.5),
  },
  logo: {
    width: wp(34),
    height: hp(10),
    marginBottom: hp(1.5),
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: hp(0.8),
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  linkedinBadge: {
    width: wp(6.8),
    height: wp(6.8),
    borderRadius: RADIUS.xs,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkedinBadgeText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '800',
    lineHeight: FONT_SIZE.lg,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: hp(0.2),
    marginBottom: hp(2.6),
  },
  rememberMeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberMeBox: {
    width: wp(5),
    height: wp(5),
    borderRadius: RADIUS.xs,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.xs,
  },
  rememberMeBoxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  rememberMeText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.textPrimary,
  },
  forgotPasswordBtn: {
    paddingVertical: hp(0.4),
  },
  forgotPasswordText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
  statusBanner: {
    width: '100%',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
    marginBottom: hp(1.8),
  },
  statusBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  errorBanner: {
    width: '100%',
    backgroundColor: COLORS.errorLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
    marginBottom: hp(1.8),
  },
  errorBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.error,
    textAlign: 'center',
  },
  signInButton: {
    marginBottom: hp(2.8),
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textPrimary,
  },
  signUpText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default styles;
