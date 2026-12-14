import React, { forwardRef } from 'react';
import { Text } from 'react-native';
import styles from './Style';

/** The app's text element. Pass `style` to override the base font. */
const AppText = forwardRef(({ style, ...rest }, ref) => (
  <Text ref={ref} style={[styles.text, style]} {...rest} />
));

AppText.displayName = 'AppText';

export default AppText;
