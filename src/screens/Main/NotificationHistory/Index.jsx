import React, { useState } from 'react';
import { FlatList, StatusBar, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, BellOff, Trash2 } from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import { COLORS, wp } from '../../../constants/Display';
import { getNotificationMeta } from '../../../services/content/notificationMeta';
import { clearAllNotifications } from '../../../store/slices/notificationsSlice';
import styles from './Style';

const NotificationHistoryScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.notifications.items);
  const [isClearModalVisible, setIsClearModalVisible] = useState(false);

  const handleClearAll = () => {
    dispatch(clearAllNotifications());
    setIsClearModalVisible(false);
  };

  const renderItem = ({ item }) => {
    const meta = getNotificationMeta(item.type);
    const Icon = meta.icon;

    return (
      <View style={styles.card}>
        <View style={[styles.iconCircle, { backgroundColor: meta.bg }]}>
          <Icon size={wp(4.6)} color={meta.color} />
        </View>
        <View style={styles.textGroup}>
          <View style={styles.titleRow}>
            <AppText style={styles.title}>{item.title}</AppText>
            <AppText style={styles.timestamp}>{item.timestamp}</AppText>
          </View>
          <AppText style={styles.message}>{item.message}</AppText>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconCircle}>
        <BellOff size={wp(8)} color={COLORS.primary} />
      </View>
      <AppText style={styles.emptyTitle}>No notifications</AppText>
      <AppText style={styles.emptySubtitle}>
        You're all caught up. New generation, approval, and publishing alerts
        will show up here.
      </AppText>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <AppTouchable
          activeOpacity={0.7}
          onPress={() => navigation?.goBack?.()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={wp(5.6)} color={COLORS.textPrimary} />
        </AppTouchable>
        <AppText style={styles.headerTitle}>Notifications</AppText>
        {notifications.length > 0 ? (
          <AppTouchable
            activeOpacity={0.7}
            onPress={() => setIsClearModalVisible(true)}
            style={styles.clearButton}
            accessibilityRole="button"
          >
            <Trash2 size={wp(4.2)} color={COLORS.error} />
            <AppText style={styles.clearText}>Clear All</AppText>
          </AppTouchable>
        ) : (
          <View style={styles.headerSpacer} />
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />

      <AppModal
        visible={isClearModalVisible}
        onClose={() => setIsClearModalVisible(false)}
        variant="center"
        iconBg={COLORS.errorLight}
        icon={<Trash2 size={wp(7)} color={COLORS.error} />}
        title="Clear All Notifications"
        message="This will permanently remove every notification from this list. This can't be undone."
        actions={[
          {
            label: 'Clear All',
            style: 'destructive',
            onPress: handleClearAll,
          },
          {
            label: 'Cancel',
            style: 'cancel',
            onPress: () => setIsClearModalVisible(false),
          },
        ]}
      />
    </SafeAreaView>
  );
};

export default NotificationHistoryScreen;
