import React from 'react';
import { View } from 'react-native';
import AppText from '../AppText/Index';
import AppTouchable from '../AppTouchable/Index';
import { ChevronRight } from 'lucide-react-native';
import SwitchToggle from 'react-native-switch-toggle';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const SettingsRow = ({
  icon,
  iconBg = COLORS.primaryLight,
  label,
  subtitle,
  onPress,
  destructive = false,
  showChevron = true,
  switchValue,
  onSwitchChange,
  disabled = false,
  isLast = false,
}) => {
  const hasSwitch = typeof switchValue === 'boolean';
  const handlePress = hasSwitch
    ? () => onSwitchChange?.(!switchValue)
    : onPress;

  return (
    <AppTouchable
      activeOpacity={0.7}
      onPress={handlePress}
      disabled={disabled}
      style={[styles.row, isLast && styles.rowLast]}
      accessibilityRole={hasSwitch ? 'switch' : 'button'}
      accessibilityState={hasSwitch ? { checked: switchValue, disabled } : { disabled }}
    >
      {icon ? (
        <View style={[styles.iconCircle, { backgroundColor: iconBg }]}>
          {icon}
        </View>
      ) : null}

      <View style={styles.textGroup}>
        <AppText style={[styles.label, destructive && styles.labelDestructive]}>
          {label}
        </AppText>
        {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
      </View>

      {hasSwitch ? (
        <View style={disabled ? styles.switchDisabled : null}>
          <SwitchToggle
            switchOn={switchValue}
            onPress={disabled ? undefined : () => onSwitchChange?.(!switchValue)}
            containerStyle={styles.switchContainer}
            circleStyle={styles.switchCircle}
            backgroundColorOn={COLORS.primary}
            backgroundColorOff={COLORS.border}
            circleColorOn={COLORS.white}
            circleColorOff={COLORS.white}
          />
        </View>
      ) : showChevron ? (
        <ChevronRight
          size={wp(4.6)}
          color={destructive ? COLORS.error : COLORS.mutedText}
        />
      ) : null}
    </AppTouchable>
  );
};

export default SettingsRow;
