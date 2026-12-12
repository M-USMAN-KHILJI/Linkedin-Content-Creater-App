import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, !connected && styles.cardDisconnected]}
      accessibilityRole="button"
    >
      <View style={styles.leftRow}>
        <View style={styles.linkedinBadge}>
          <Text style={styles.linkedinBadgeText}>in</Text>
        </View>

        <View style={styles.textGroup}>
          <View style={styles.statusRow}>
            {connected ? (
              <CheckCircle2 size={wp(4)} color={COLORS.success} />
            ) : (
              <AlertCircle size={wp(4)} color={COLORS.warning} />
            )}
            <Text
              style={[
                styles.statusTitle,
                connected ? styles.statusConnected : styles.statusDisconnected,
              ]}
            >
              {connected ? 'LinkedIn Connected' : 'LinkedIn Not Connected'}
            </Text>
          </View>

          <Text style={styles.subtitle} numberOfLines={1}>
            {connected
              ? `${memberName}${headline ? ` • ${headline}` : ''}`
              : 'Connect your LinkedIn profile to enable approved publishing'}
          </Text>
        </View>
      </View>

      <View style={styles.actionPill}>
        <Text style={styles.actionText}>
          {connected ? 'Manage' : 'Connect'}
        </Text>
        <ChevronRight size={wp(4)} color={COLORS.primary} />
      </View>
    </TouchableOpacity>
  );
};

export default LinkedInStatusCard;
