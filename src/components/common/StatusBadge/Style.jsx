import { StyleSheet } from 'react-native';
import {
  FONT_FAMILY,
  FONT_SIZE,
  RADIUS,
  SPACING,
  hp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: hp(0.4),
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
  },
});

export default styles;
