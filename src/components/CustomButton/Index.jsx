import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import AppTouchable from '../common/AppTouchable/Index';
import AppText from '../common/AppText/Index';
import { COLORS } from '../../constants/Display';
import styles from './Style';

const CustomButton = ({
  title,
  onPress,
  leftIcon = null,
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  return (
    <AppTouchable
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.button, (disabled || loading) && styles.buttonDisabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.white} />
      ) : (
        <>
          {leftIcon ? <View style={styles.iconContainer}>{leftIcon}</View> : null}
          <AppText style={[styles.title, textStyle]}>{title}</AppText>
        </>
      )}
    </AppTouchable>
  );
};

export default CustomButton;
