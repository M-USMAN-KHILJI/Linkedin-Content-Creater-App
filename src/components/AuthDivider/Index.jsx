import React from 'react';
import { View } from 'react-native';
import AppText from '../common/AppText/Index';
import styles from './Style';

const AuthDivider = ({ label = 'OR', style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.line} />
      <AppText style={styles.text}>{label}</AppText>
      <View style={styles.line} />
    </View>
  );
};

export default AuthDivider;
