import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Bell, Sparkles } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const DashboardHeader = ({
  userName = 'Creator',
  unreadCount = 0,
  onNotificationsPress,
  onProfilePress,
}) => {
  const initials = (userName || 'C')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');

  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <View style={styles.brandRow}>
          <Sparkles size={wp(4.2)} color={COLORS.primary} />
          <Text style={styles.brandText}>LINKEDIN AI STUDIO</Text>
        </View>
        <Text style={styles.greeting} numberOfLines={1}>
          Welcome back, {userName}
        </Text>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={onNotificationsPress}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
        >
          <Bell size={wp(5.2)} color={COLORS.textPrimary} />
          {unreadCount > 0 ? <View style={styles.unreadDot} /> : null}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onProfilePress}
          style={styles.avatarButton}
          accessibilityRole="button"
          accessibilityLabel="Profile"
        >
          <Text style={styles.avatarText}>{initials}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DashboardHeader;
