import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const PromptCheckbox = ({ checked, onToggle, label, hint }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onToggle}
      style={styles.container}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked ? <Check size={wp(3.6)} color={COLORS.white} /> : null}
      </View>
      <View style={styles.textGroup}>
        <Text style={styles.label}>{label}</Text>
        {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      </View>
    </TouchableOpacity>
  );
};

export default PromptCheckbox;
