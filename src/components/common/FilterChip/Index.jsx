import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../../../constants/Display';
import styles from './Style';

const FilterChip = ({ label, count, active, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.label, active && styles.labelActive]}>
        {label}
      </Text>
      {typeof count === 'number' ? (
        <Text
          style={[styles.count, active && styles.countActive]}
          accessibilityLabel={`${count}`}
        >
          {count}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
};

export default FilterChip;
