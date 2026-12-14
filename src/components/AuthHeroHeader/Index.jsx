import React from 'react';
import { View } from 'react-native';
import AppText from '../common/AppText/Index';
import AppTouchable from '../common/AppTouchable/Index';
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
        <AppTouchable
          activeOpacity={0.7}
          onPress={onBackPress}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel={backAccessibilityLabel}
        >
          <ArrowLeft size={wp(6)} color={COLORS.textPrimary} />
        </AppTouchable>
      ) : null}

      <View style={styles.heroContainer}>
        {icon ? <View style={styles.iconCircle}>{icon}</View> : null}
        <AppText style={styles.title}>{title}</AppText>
        {subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}
      </View>
    </>
  );
};

export default AuthHeroHeader;
