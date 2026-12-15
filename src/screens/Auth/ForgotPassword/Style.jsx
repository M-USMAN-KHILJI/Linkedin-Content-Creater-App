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
  contentContainer: {
    width: '100%',
    alignItems: 'center',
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
  sendButton: {
    marginTop: hp(1.8),
    marginBottom: hp(2.5),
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
