import React, { forwardRef } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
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
            <TouchableOpacity
              onPress={onRightIconPress}
              activeOpacity={0.7}
              style={styles.rightIcon}
              disabled={!onRightIconPress}
              accessibilityRole="button"
            >
              {rightIcon}
            </TouchableOpacity>
          ) : null}
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    );
  },
);

CustomInput.displayName = 'CustomInput';

export default CustomInput;
