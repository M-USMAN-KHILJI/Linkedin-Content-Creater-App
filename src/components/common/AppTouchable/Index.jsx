import React, { forwardRef } from 'react';
import { TouchableOpacity } from 'react-native';

/** The app's pressable element, with one shared press feedback. */
const AppTouchable = forwardRef(
  ({ activeOpacity = 0.7, accessibilityRole = 'button', ...rest }, ref) => (
    <TouchableOpacity
      ref={ref}
      activeOpacity={activeOpacity}
      accessibilityRole={accessibilityRole}
      {...rest}
    />
  ),
);

AppTouchable.displayName = 'AppTouchable';

export default AppTouchable;
