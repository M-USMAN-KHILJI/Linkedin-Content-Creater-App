import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import styles from './Style';

const StatsCard = ({
  icon,
  count = 0,
  label,
  accentBg,
  onPress,
  style,
}) => {
  return (
    <AppTouchable
      activeOpacity={0.82}
      onPress={onPress}
      style={[styles.card, style]}
      accessibilityRole="button"
    >
      <View style={[styles.iconBox, accentBg ? { backgroundColor: accentBg } : null]}>
        {icon}
      </View>
      <AppText style={styles.count}>{count}</AppText>
      <AppText style={styles.label} numberOfLines={1}>
        {label}
      </AppText>
    </AppTouchable>
  );
};

export default StatsCard;
