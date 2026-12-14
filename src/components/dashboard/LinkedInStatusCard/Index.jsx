import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const LinkedInStatusCard = ({
  connected = false,
  memberName = '',
  headline = '',
  onPress,
}) => {
  return (
    <AppTouchable
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, !connected && styles.cardDisconnected]}
      accessibilityRole="button"
    >
      <View style={styles.leftRow}>
        <View style={styles.linkedinBadge}>
          <AppText style={styles.linkedinBadgeText}>in</AppText>
        </View>

        <View style={styles.textGroup}>
          <View style={styles.statusRow}>
            {connected ? (
              <CheckCircle2 size={wp(4)} color={COLORS.success} />
            ) : (
              <AlertCircle size={wp(4)} color={COLORS.warning} />
            )}
            <AppText
              style={[
                styles.statusTitle,
                connected ? styles.statusConnected : styles.statusDisconnected,
              ]}
            >
              {connected ? 'LinkedIn Connected' : 'LinkedIn Not Connected'}
            </AppText>
          </View>

          <AppText style={styles.subtitle} numberOfLines={1}>
            {connected
              ? `${memberName}${headline ? ` • ${headline}` : ''}`
              : 'Connect your LinkedIn profile to enable approved publishing'}
          </AppText>
        </View>
      </View>

      <View style={styles.actionPill}>
        <AppText style={styles.actionText}>
          {connected ? 'Manage' : 'Connect'}
        </AppText>
        <ChevronRight size={wp(4)} color={COLORS.primary} />
      </View>
    </AppTouchable>
  );
};

export default LinkedInStatusCard;
