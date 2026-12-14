import { StatusBar, StyleSheet } from 'react-native';
import { COLORS, RADIUS, hp, wp } from '../../../constants/Display';

// The app is edge-to-edge, so the measured trigger position already includes the
// status bar and the library adds it a second time. This takes it back out.
const STATUS_BAR_OFFSET = StatusBar.currentHeight || 0;

const styles = StyleSheet.create({
  hiddenLabel: {
    display: 'none',
  },
  menu: {
    marginTop: hp(0.6) - STATUS_BAR_OFFSET,
    overflow: 'hidden',
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: hp(0.6) },
    shadowOpacity: 0.12,
    shadowRadius: wp(2.5),
    elevation: 12,
  },
});

export default styles;
