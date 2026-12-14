import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { Check } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const PromptCheckbox = ({ checked, onToggle, label, hint }) => {
  return (
    <AppTouchable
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
        <AppText style={styles.label}>{label}</AppText>
        {hint ? <AppText style={styles.hint}>{hint}</AppText> : null}
      </View>
    </AppTouchable>
  );
};

export default PromptCheckbox;
