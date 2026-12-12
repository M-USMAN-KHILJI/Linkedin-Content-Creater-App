import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  hp,
  wp,
} from '../../constants/Display';

const styles = StyleSheet.create({
  backButton: {
    width: wp(10),
    height: wp(10),
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: hp(3),
  },
  heroContainer: {
    alignItems: 'center',
    marginTop: hp(2),
  },
  iconCircle: {
    width: wp(24),
    height: wp(24),
    borderRadius: wp(12),
    backgroundColor: COLORS.primaryLight,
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
});

export default styles;
