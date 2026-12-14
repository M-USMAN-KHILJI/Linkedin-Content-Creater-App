import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import { Bell, ChevronRight, LogOut, Sparkles, User } from 'lucide-react-native';

import UserAvatar from '../../common/UserAvatar/Index';
import DropdownMenu from '../../common/DropdownMenu/Index';
import { COLORS, wp } from '../../../constants/Display';
import { getNotificationMeta } from '../../../services/content/notificationMeta';
import styles from './Style';

const PROFILE_ITEMS = [
  { id: 'profile', label: 'Profile' },
  { id: 'logout', label: 'Logout' },
];

const renderProfileItem = item => {
  if (item.id === 'logout') {
    return (
      <View style={[styles.menuRow, styles.menuRowDivided]}>
        <View style={[styles.menuIconCircle, styles.destructiveIconCircle]}>
          <LogOut size={wp(4.2)} color={COLORS.error} />
        </View>
        <AppText style={[styles.menuRowText, styles.destructiveText]}>
          {item.label}
        </AppText>
      </View>
    );
  }
  return (
    <View style={styles.menuRow}>
      <View style={styles.menuIconCircle}>
        <User size={wp(4.2)} color={COLORS.primary} />
      </View>
      <AppText style={styles.menuRowText}>{item.label}</AppText>
    </View>
  );
};

const renderNotificationItem = item => {
  if (item.id === 'see_all') {
    return (
      <View style={[styles.seeAllRow, styles.menuRowDivided]}>
        <AppText style={styles.seeAllText}>{item.label}</AppText>
        <ChevronRight size={wp(4)} color={COLORS.primary} />
      </View>
    );
  }
  if (item.id === 'empty') {
    return (
      <View style={styles.menuRow}>
        <AppText style={styles.emptyNotifText}>{item.label}</AppText>
      </View>
    );
  }

  const meta = getNotificationMeta(item.type);
  const Icon = meta.icon;
  return (
    <View style={styles.notifRow}>
      <View style={[styles.notifIconCircle, { backgroundColor: meta.bg }]}>
        <Icon size={wp(4)} color={meta.color} />
      </View>
      <View style={styles.notifTextGroup}>
        <View style={styles.notifTitleRow}>
          <AppText style={styles.notifTitle} numberOfLines={1}>
            {item.title}
          </AppText>
          <AppText style={styles.notifTimestamp}>{item.timestamp}</AppText>
        </View>
        <AppText style={styles.notifMessage} numberOfLines={1}>
          {item.message}
        </AppText>
      </View>
    </View>
  );
};

const DashboardHeader = ({
  userName = 'Creator',
  avatarUri,
  unreadCount = 0,
  notifications = [],
  onSeeAllNotifications,
  onProfilePress,
  onLogoutPress,
}) => {
  const notificationItems = [
    ...(notifications.length === 0
      ? [{ id: 'empty', label: 'No notifications yet' }]
      : notifications.map(item => ({ ...item, label: item.title }))),
    { id: 'see_all', label: 'See All Notifications' },
  ];

  const handleNotificationSelect = item => {
    if (item.id === 'see_all') {
      onSeeAllNotifications?.();
    }
  };

  const handleProfileSelect = item => {
    if (item.id === 'profile') {
      onProfilePress?.();
    } else {
      onLogoutPress?.();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <View style={styles.brandRow}>
          <Sparkles size={wp(4.2)} color={COLORS.primary} />
          <AppText style={styles.brandText}>LINKEDIN AI STUDIO</AppText>
        </View>
        <AppText style={styles.greeting} numberOfLines={1}>
          Welcome back, {userName}
        </AppText>
      </View>

      <View style={styles.actionsRow}>
        <DropdownMenu
          accessibilityLabel="Notifications"
          items={notificationItems}
          renderItem={renderNotificationItem}
          onSelect={handleNotificationSelect}
          menuWidth={wp(80)}
          header={
            <View style={styles.menuHeader}>
              <AppText style={styles.menuHeaderTitle}>Notifications</AppText>
              {unreadCount > 0 ? (
                <AppText style={styles.menuHeaderBadge}>{unreadCount} new</AppText>
              ) : null}
            </View>
          }
          triggerStyle={styles.iconButton}
          trigger={
            <>
              <Bell size={wp(5.2)} color={COLORS.textPrimary} />
              {unreadCount > 0 ? <View style={styles.unreadDot} /> : null}
            </>
          }
        />

        <DropdownMenu
          accessibilityLabel="Profile menu"
          items={PROFILE_ITEMS}
          renderItem={renderProfileItem}
          onSelect={handleProfileSelect}
          menuWidth={wp(52)}
          header={
            <View style={styles.menuHeader}>
              <AppText style={styles.menuHeaderTitle} numberOfLines={1}>
                {userName}
              </AppText>
            </View>
          }
          triggerStyle={styles.avatarButton}
          trigger={
            <UserAvatar name={userName} uri={avatarUri} size={wp(10)} />
          }
        />
      </View>
    </View>
  );
};

export default DashboardHeader;
