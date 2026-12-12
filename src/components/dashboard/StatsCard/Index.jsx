import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={[styles.card, style]}
      accessibilityRole="button"
    >
      <View style={[styles.iconBox, accentBg ? { backgroundColor: accentBg } : null]}>
        {icon}
      </View>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default StatsCard;
