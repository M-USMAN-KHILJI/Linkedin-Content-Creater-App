import React, { forwardRef } from 'react';
import { View, TextInput } from 'react-native';
import AppTouchable from '../common/AppTouchable/Index';
import AppText from '../common/AppText/Index';
import { COLORS } from '../../constants/Display';
import styles from './Style';

const CustomInput = forwardRef(
  (
    {
      value,
      onChangeText,
      placeholder,
      leftIcon = null,
      rightIcon = null,
      onRightIconPress,
      secureTextEntry = false,
      keyboardType = 'default',
      autoCapitalize = 'none',
      error = '',
      style,
      accessibilityLabel,
      ...rest
    },
    ref,
  ) => {
    return (
      <View style={[styles.wrapper, style]}>
        <View style={[styles.container, error ? styles.containerError : null]}>
          {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={COLORS.placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            accessibilityLabel={accessibilityLabel || placeholder}
            style={styles.input}
            {...rest}
          />
          {rightIcon ? (
            <AppTouchable
              onPress={onRightIconPress}
              activeOpacity={0.7}
              style={styles.rightIcon}
              disabled={!onRightIconPress}
              accessibilityRole="button"
            >
              {rightIcon}
            </AppTouchable>
          ) : null}
        </View>
        {error ? <AppText style={styles.errorText}>{error}</AppText> : null}
      </View>
    );
  },
);

CustomInput.displayName = 'CustomInput';

export default CustomInput;
