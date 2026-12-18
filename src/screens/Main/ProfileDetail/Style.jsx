import { StyleSheet } from 'react-native';
import { COLORS, FONT_FAMILY, FONT_SIZE, RADIUS, SPACING, hp, wp } from '../../../constants/Display';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
  },
  backButton: {
    width: wp(11),
    height: wp(11),
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONT_SIZE.lg,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerSpacer: {
    width: wp(11),
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.md,
    paddingBottom: hp(3),
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: hp(1),
    marginBottom: hp(3),
  },
  avatarHint: {
    marginTop: hp(1),
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
  },
  label: {
    marginBottom: hp(0.6),
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  readOnlyField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    height: hp(6.4),
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceMuted,
  },
  readOnlyText: {
    flex: 1,
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
  },
  helperText: {
    marginTop: hp(0.6),
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
  },
  sectionLabel: {
    marginTop: hp(3),
    marginBottom: hp(0.8),
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  footer: {
    paddingHorizontal: SPACING.md,
    paddingVertical: hp(1.2),
  },
});

export default styles;
