import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  SPACING,
  hp,
} from '../../constants/Display';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp(2.2),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.divider,
  },
  text: {
    marginHorizontal: SPACING.sm,
    fontSize: FONT_SIZE.sm,
    fontFamily: FONT_FAMILY.medium,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
});

export default styles;
