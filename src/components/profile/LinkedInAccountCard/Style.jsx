import { StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY, FONT_SIZE, RADIUS, SPACING, hp, wp } from '../../../constants/Display';

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  textGroup: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: hp(0.2),
  },
  email: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: wp(1.4),
    marginTop: hp(1.4),
    paddingHorizontal: SPACING.sm,
    paddingVertical: hp(0.5),
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.successLight,
  },
  statusText: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.success,
  },
  emptyText: {
    flex: 1,
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
  },
});

export default styles;
