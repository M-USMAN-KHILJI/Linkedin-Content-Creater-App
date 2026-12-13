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
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
    padding: SPACING.md,
    marginBottom: hp(2),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    marginBottom: hp(1.4),
  },
  title: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  stageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2.5),
    paddingVertical: hp(0.55),
  },
  dot: {
    width: wp(3.6),
    height: wp(3.6),
    borderRadius: wp(1.8),
    marginHorizontal: wp(0.45),
  },
  dotActive: {
    backgroundColor: COLORS.primary,
  },
  dotPending: {
    backgroundColor: COLORS.border,
  },
  stageText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
  },
  stageActive: {
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
  stageDone: {
    color: COLORS.success,
  },
});

export default styles;
