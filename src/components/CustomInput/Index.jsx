import React from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { COLORS } from '../../constants/Display';
import styles from './Style';

const CustomInput = ({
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
  ...rest
}) => {
  return (
    <View style={[styles.wrapper, style]}>
      <View style={[styles.container, error ? styles.containerError : null]}>
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={styles.input}
          {...rest}
        />
        {rightIcon ? (
          <TouchableOpacity
            onPress={onRightIconPress}
            activeOpacity={0.7}
            style={styles.rightIcon}
            disabled={!onRightIconPress}
          >
            {rightIcon}
          </TouchableOpacity>
        ) : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

export default CustomInput;
