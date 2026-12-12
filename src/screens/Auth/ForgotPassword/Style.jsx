import { StyleSheet } from 'react-native';
import {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  hp,
} from '../../../constants/Display';

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: hp(1.5),
    paddingBottom: hp(5),
  },
  contentContainer: {
    width: '100%',
    alignItems: 'center',
  },
  sendButton: {
    marginTop: hp(1.8),
    marginBottom: hp(2.5),
  },
  backToLoginBtn: {
    paddingVertical: hp(0.6),
  },
  backToLoginText: {
    fontSize: FONT_SIZE.md,
    fontFamily: FONT_FAMILY.semiBold,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default styles;
