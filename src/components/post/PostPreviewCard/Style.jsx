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
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: hp(2),
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hp(1.4),
  },
  authorRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: SPACING.sm,
    gap: wp(2.5),
  },
  authorMeta: {
    flex: 1,
  },
  authorName: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  postText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textPrimary,
    lineHeight: hp(2.4),
    marginBottom: hp(1.2),
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(1.8),
    marginBottom: hp(1.5),
  },
  tagChip: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: hp(0.4),
  },
  tagText: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },
  imageWrapper: {
    marginBottom: hp(1.5),
  },
  postImage: {
    width: '100%',
    height: hp(24),
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surfaceMuted,
  },
  aiDisclosure: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
    marginTop: hp(0.5),
  },
  sourcesBox: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    marginBottom: hp(1.5),
  },
  sourcesTitle: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: hp(0.3),
  },
  sourcesHint: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
    marginBottom: hp(0.6),
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(0.45),
    gap: wp(2),
  },
  sourceText: {
    flex: 1,
  },
  sourceLabel: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.primary,
  },
  sourceSite: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
  },
  safetyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    gap: wp(2),
    marginBottom: hp(1.4),
  },
  safetyText: {
    flex: 1,
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.medium,
    color: COLORS.primaryDark,
    lineHeight: hp(2),
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionBtn: {
    flex: 1,
    height: hp(5.6),
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(1.5),
  },
  rejectBtn: {
    backgroundColor: COLORS.errorLight,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  rejectText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.error,
  },
  acceptBtn: {
    backgroundColor: COLORS.primary,
  },
  acceptText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.white,
  },
  finalBanner: {
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  publishingBanner: {
    backgroundColor: COLORS.primaryLight,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(2),
  },
  publishingText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },
  retryBtn: {
    marginTop: hp(1),
  },
  publishedBanner: {
    backgroundColor: COLORS.successLight,
  },
  publishedText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.success,
  },
  rejectedBanner: {
    backgroundColor: COLORS.errorLight,
  },
  rejectedText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.error,
    textAlign: 'center',
  },
});

export default styles;
