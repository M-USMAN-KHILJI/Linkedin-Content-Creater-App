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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.4),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  iconCircle: {
    width: wp(9.5),
    height: wp(9.5),
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  textGroup: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  label: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  labelDestructive: {
    color: COLORS.error,
  },
  subtitle: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
    marginTop: hp(0.2),
  },
  switchContainer: {
    width: wp(11.5),
    height: wp(6.5),
    borderRadius: RADIUS.pill,
    padding: wp(0.6),
    marginTop: 0,
  },
  switchCircle: {
    width: wp(5.3),
    height: wp(5.3),
    borderRadius: RADIUS.pill,
  },
  switchDisabled: {
    opacity: 0.4,
  },
});

export default styles;
