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
  button: {
    width: '100%',
    height: hp(6.4),
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: hp(0.4) },
    shadowOpacity: 0.2,
    shadowRadius: wp(2),
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  iconContainer: {
    marginRight: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
  },
});

export default styles;
