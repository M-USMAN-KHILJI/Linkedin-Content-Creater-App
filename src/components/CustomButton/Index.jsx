import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator } from 'react-native';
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
    <TouchableOpacity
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
          <Text style={[styles.title, textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;
