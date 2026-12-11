import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  SPACING,
  hp,
  wp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.white,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: hp(1.5),
    paddingBottom: hp(3),
  },
  backButton: {
    width: wp(10),
    height: wp(10),
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: hp(3),
  },
  contentContainer: {
    alignItems: 'center',
    marginTop: hp(2),
  },
  iconCircle: {
    width: wp(24),
    height: wp(24),
    borderRadius: wp(12),
    backgroundColor: '#E6F0FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(3),
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: hp(1.2),
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: hp(2.8),
    paddingHorizontal: wp(4),
    marginBottom: hp(4),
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
