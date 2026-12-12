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
    paddingTop: hp(1.5),
    paddingBottom: hp(5),
  },
  contentContainer: {
    width: '100%',
    alignItems: 'center',
  },
  emailBadge: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(0.7),
    marginTop: -hp(2.5),
    marginBottom: hp(3.2),
    maxWidth: '92%',
  },
  emailText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primaryDark,
    textAlign: 'center',
  },
  otpWrapper: {
    marginBottom: hp(1.2),
  },
  mockHintText: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: hp(1.2),
  },
  statusBanner: {
    width: '100%',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.1),
    marginTop: hp(0.6),
  },
  statusBannerText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.primaryDark,
    textAlign: 'center',
    lineHeight: hp(2.3),
  },
  verifyButton: {
    marginTop: hp(1.6),
    marginBottom: hp(2.4),
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  resendPrompt: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
  },
  resendLink: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
    paddingVertical: wp(0.5),
  },
  resendLinkDisabled: {
    color: COLORS.placeholder,
  },
});

export default styles;
