import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  hp,
  wp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: hp(1.5),
    paddingBottom: hp(5),
  },
  form: {
    width: '100%',
    marginTop: hp(2),
  },
  hint: {
    marginTop: -hp(0.6),
    marginBottom: hp(1.4),
    marginLeft: wp(1),
    fontSize: FONT_SIZE.xs,
    fontFamily: FONT_FAMILY.regular,
    color: COLORS.mutedText,
  },
  submitButton: {
    marginTop: hp(1),
  },
});

export default styles;
