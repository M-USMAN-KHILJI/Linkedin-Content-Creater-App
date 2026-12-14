import React from 'react';
import AppText from '../AppText/Index';
import AppTouchable from '../AppTouchable/Index';
import { COLORS } from '../../../constants/Display';
import styles from './Style';

const FilterChip = ({ label, count, active, onPress }) => {
  return (
    <AppTouchable
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.chip, active && styles.chipActive]}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <AppText style={[styles.label, active && styles.labelActive]}>
        {label}
      </AppText>
      {typeof count === 'number' ? (
        <AppText
          style={[styles.count, active && styles.countActive]}
          accessibilityLabel={`${count}`}
        >
          {count}
        </AppText>
      ) : null}
    </AppTouchable>
  );
};

export default FilterChip;
