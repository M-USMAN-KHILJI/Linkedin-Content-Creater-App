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
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: hp(5),
    paddingHorizontal: SPACING.sm,
    paddingVertical: hp(0.7),
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: wp(1.6),
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  labelActive: {
    color: COLORS.white,
  },
  count: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.mutedText,
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: wp(1.6),
    paddingVertical: hp(0.1),
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    minWidth: wp(5.5),
    textAlign: 'center',
  },
  countActive: {
    color: COLORS.primaryDark,
    backgroundColor: COLORS.white,
  },
});

export default styles;
