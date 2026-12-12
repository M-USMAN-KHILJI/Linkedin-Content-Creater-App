import { StyleSheet } from 'react-native';
import { COLORS, SPACING, hp } from '../../constants/Display';

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: COLORS.white,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: hp(3),
  },
});

export default styles;
