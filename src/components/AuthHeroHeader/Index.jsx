import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS, wp } from '../../constants/Display';
import styles from './Style';

/**
 * Reusable header for secondary auth screens (Forgot Password, Reset Password,
 * Email Verification) featuring a back button, circular icon badge, title, and subtitle.
 */
const AuthHeroHeader = ({
  icon,
  title,
  subtitle,
  onBackPress,
  backAccessibilityLabel = 'Go back',
}) => {
  return (
    <>
      {onBackPress ? (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBackPress}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel={backAccessibilityLabel}
        >
          <ArrowLeft size={wp(6)} color={COLORS.textPrimary} />
        </TouchableOpacity>
      ) : null}

      <View style={styles.heroContainer}>
        {icon ? <View style={styles.iconCircle}>{icon}</View> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </>
  );
};

export default AuthHeroHeader;
