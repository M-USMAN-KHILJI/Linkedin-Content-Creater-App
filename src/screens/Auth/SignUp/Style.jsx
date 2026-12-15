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
    justifyContent: 'flex-start',
    paddingTop: hp(0.5),
    paddingBottom: hp(5),
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: hp(2.8),
  },
  logo: {
    width: wp(32),
    height: hp(9),
    marginBottom: hp(1.2),
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: hp(0.6),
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
  statusBanner: {
    width: '100%',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
    marginTop: hp(0.8),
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
    marginTop: hp(0.8),
  },
  errorBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.error,
    textAlign: 'center',
  },
  createAccountButton: {
    marginTop: hp(1.2),
    marginBottom: hp(2.4),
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
  signInText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default styles;
