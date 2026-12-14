import { StyleSheet } from 'react-native';
import { COLORS, wp } from '../../../constants/Display';

const styles = StyleSheet.create({
  ring: {
    padding: wp(1),
    borderRadius: wp(20),
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    backgroundColor: COLORS.surface,
  },
  badge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: wp(9.5),
    height: wp(9.5),
    borderRadius: wp(4.75),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
});

export default styles;
