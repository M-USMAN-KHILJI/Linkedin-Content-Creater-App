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
  modalWrapper: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  modalWrapperCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingTop: hp(3.2),
    paddingBottom: hp(4),
    alignItems: 'center',
  },
  cardCentered: {
    width: '100%',
    borderRadius: RADIUS.lg,
    paddingTop: hp(3.6),
    paddingBottom: hp(3),
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: hp(1) },
    shadowOpacity: 0.18,
    shadowRadius: wp(4),
    elevation: 10,
  },
  iconBadge: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hp(2),
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontFamily: FONT_FAMILY.bold,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: hp(0.8),
  },
  message: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: hp(2.3),
    marginBottom: hp(2.4),
  },
  actionsGroup: {
    width: '100%',
    gap: hp(1.2),
  },
  actionButton: {
    width: '100%',
  },
  destructiveButton: {
    backgroundColor: COLORS.errorLight,
    shadowColor: COLORS.transparent,
    shadowOpacity: 0,
    elevation: 0,
  },
  destructiveText: {
    color: COLORS.error,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: hp(0.8),
  },
  cancelText: {
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.mutedText,
  },
});

export default styles;
