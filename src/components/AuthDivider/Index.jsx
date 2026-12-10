import React from 'react';
import { View, Text } from 'react-native';
import styles from './Style';

const AuthDivider = ({ label = 'OR', style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.line} />
      <Text style={styles.text}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
};

export default AuthDivider;
