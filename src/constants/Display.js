import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export { wp, hp };

export const COLORS = {
  primary: '#0A78F2',
  primaryDark: '#005EC4',
  primaryLight: '#E6F0FD',
  white: '#FFFFFF',
  black: '#111827',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  placeholder: '#6B7280',
  border: '#E2E8F0',
  divider: '#D1D5DB',
  inputBg: '#FFFFFF',
  error: '#EF4444',
  success: '#16A34A',
  successLight: '#DCFCE7',
  transparent: 'transparent',
};

export const FONT_SIZE = {
  xs: wp(3.2),
  sm: wp(3.6),
  md: wp(4),
  lg: wp(4.5),
  xl: wp(5.5),
  xxl: wp(7.2),
};

export const FONT_FAMILY = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

export const RADIUS = {
  xs: wp(1.5),
  sm: wp(2.5),
  md: wp(3.5),
  lg: wp(5),
  pill: wp(8),
};

export const SPACING = {
  xs: wp(2),
  sm: wp(3),
  md: wp(4),
  lg: wp(6),
  xl: wp(8),
  vXs: hp(0.8),
  vSm: hp(1.5),
  vMd: hp(2.2),
  vLg: hp(3.5),
};
