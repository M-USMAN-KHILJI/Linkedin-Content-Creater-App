import React, { useState } from 'react';
import { Alert, Linking, ScrollView, StatusBar, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import {
  Bell,
  ChevronRight,
  FileText,
  HelpCircle,
  Info,
  KeyRound,
  Link2,
  LogOut,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import CustomButton from '../../../components/CustomButton/Index';
import LinkedInStatusCard from '../../../components/dashboard/LinkedInStatusCard/Index';
import UserAvatar from '../../../components/common/UserAvatar/Index';
import SettingsRow from '../../../components/common/SettingsRow/Index';
import { COLORS, wp } from '../../../constants/Display';
import { version as appVersion } from '../../../../package.json';
import { useToast } from '../../../context/ToastContext';
import { getApiErrorMessage } from '../../../services/api/client';
import {
  disconnectLinkedInAccount,
  getLinkedInAuthUrl,
} from '../../../services/linkedin/linkedinAuthApi';
import { disconnectLinkedIn } from '../../../store/slices/linkedinSlice';
import { clearSession } from '../../../store/slices/sessionSlice';
import { resetNotifications } from '../../../store/slices/notificationsSlice';
import { clearPersistedSession } from '../../../utils/persistedSession';
import { teardownPushNotifications } from '../../../services/notifications/pushNotifications';
import styles from './Style';

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const user = useSelector(state => state.user);
  const linkedInAccount = useSelector(state => state.linkedin);

  const [pushEnabled, setPushEnabled] = useState(true);
  const [notifyGeneration, setNotifyGeneration] = useState(true);
  const [notifyApproval, setNotifyApproval] = useState(true);
  const [notifyPublished, setNotifyPublished] = useState(true);
  const [notifyRejectedFailed, setNotifyRejectedFailed] = useState(true);
  const [isLinkedInModalVisible, setIsLinkedInModalVisible] = useState(false);
  const [isLinkedInBusy, setIsLinkedInBusy] = useState(false);
  const [isSignOutModalVisible, setIsSignOutModalVisible] = useState(false);

  const showComingSoon = (title, message) => {
    Alert.alert(title, message || 'This will be available in a future update.');
  };

  const handleLinkedInPress = () => {
    setIsLinkedInModalVisible(true);
  };

  const handleCloseLinkedInModal = () => {
    setIsLinkedInModalVisible(false);
  };

  const handleConnectLinkedIn = async () => {
    setIsLinkedInBusy(true);
    try {
      const { authorization_url } = await getLinkedInAuthUrl();
      await Linking.openURL(authorization_url);
      setIsLinkedInModalVisible(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsLinkedInBusy(false);
    }
  };

  const handleDisconnectLinkedIn = async () => {
    setIsLinkedInBusy(true);
    try {
      await disconnectLinkedInAccount();
      dispatch(disconnectLinkedIn());
      showToast('LinkedIn account disconnected.', 'success');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsLinkedInBusy(false);
      setIsLinkedInModalVisible(false);
    }
  };

  const handlePushToggle = value => {
    setPushEnabled(value);
    if (!value) {
      setNotifyGeneration(false);
      setNotifyApproval(false);
      setNotifyPublished(false);
      setNotifyRejectedFailed(false);
    } else {
      setNotifyGeneration(true);
      setNotifyApproval(true);
      setNotifyPublished(true);
      setNotifyRejectedFailed(true);
    }
  };

  const handleSignOut = () => {
    setIsSignOutModalVisible(true);
  };

  const handleCloseSignOutModal = () => {
    setIsSignOutModalVisible(false);
  };

  const handleConfirmSignOut = () => {
    setIsSignOutModalVisible(false);
    teardownPushNotifications();
    dispatch(clearSession());
    dispatch(resetNotifications());
    clearPersistedSession();
    navigation?.getParent?.()?.replace?.('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AppText style={styles.screenTitle}>Profile & Settings</AppText>

        <AppTouchable
          activeOpacity={0.8}
          style={styles.profileCard}
          onPress={() => navigation?.navigate?.('ProfileDetail')}
          accessibilityRole="button"
          accessibilityLabel="Open profile details"
        >
          <UserAvatar name={user.name} uri={user.avatarUri} size={wp(16)} />
          <View style={styles.profileTextGroup}>
            <AppText style={styles.profileName}>{user.name}</AppText>
            <AppText style={styles.profileEmail}>{user.email}</AppText>
          </View>
          <ChevronRight size={wp(5)} color={COLORS.mutedText} />
        </AppTouchable>

        <AppText style={styles.sectionLabel}>LinkedIn Account</AppText>
        <LinkedInStatusCard
          connected={linkedInAccount.connected}
          memberName={linkedInAccount.memberName}
          headline={linkedInAccount.headline}
          onPress={handleLinkedInPress}
        />

        <AppText style={styles.sectionLabel}>Security</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<KeyRound size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Change Password"
            subtitle="Update the password you sign in with"
            onPress={() => navigation?.navigate?.('ChangePassword')}
            isLast
          />
        </View>

        <AppText style={styles.sectionLabel}>Notification Preferences</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<Bell size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Notification History"
            subtitle="See past generation, approval, and publishing alerts"
            onPress={() => navigation?.navigate?.('NotificationHistory')}
          />
          <SettingsRow
            icon={<Bell size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Push Notifications"
            subtitle="Master switch for all push alerts"
            switchValue={pushEnabled}
            onSwitchChange={handlePushToggle}
          />
          <SettingsRow
            label="Generation Complete"
            subtitle="Topic research and drafting finished"
            switchValue={notifyGeneration}
            onSwitchChange={setNotifyGeneration}
            disabled={!pushEnabled}
          />
          <SettingsRow
            label="Approval Required"
            subtitle="A new draft is ready for your review"
            switchValue={notifyApproval}
            onSwitchChange={setNotifyApproval}
            disabled={!pushEnabled}
          />
          <SettingsRow
            label="Published"
            subtitle="Your post went live on LinkedIn"
            switchValue={notifyPublished}
            onSwitchChange={setNotifyPublished}
            disabled={!pushEnabled}
          />
          <SettingsRow
            label="Rejected / Failed"
            subtitle="A post was rejected or publishing failed"
            switchValue={notifyRejectedFailed}
            onSwitchChange={setNotifyRejectedFailed}
            disabled={!pushEnabled}
            isLast
          />
        </View>

        <AppText style={styles.sectionLabel}>Content Preferences</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<SlidersHorizontal size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Default Tone & Length"
            subtitle="Professional • Medium length"
            onPress={() =>
              showComingSoon(
                'Default Tone & Length',
                'Saved content preferences will sync with your account once the backend is connected.',
              )
            }
          />
          <SettingsRow
            icon={<Sparkles size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Hashtag Preference"
            subtitle="Auto-generate 3-5 relevant hashtags"
            onPress={() =>
              showComingSoon(
                'Hashtag Preference',
                'Customize hashtag count and style in a future update.',
              )
            }
            isLast
          />
        </View>

        <AppText style={styles.sectionLabel}>Privacy & Data</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<Trash2 size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Manage Saved Content"
            subtitle="Review or clear drafts, pending, and archived posts"
            onPress={() => navigation?.navigate?.('Posts')}
          />
          <SettingsRow
            icon={<ShieldCheck size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Privacy Policy"
            onPress={() =>
              showComingSoon(
                'Privacy Policy',
                'The privacy policy link will open here once published.',
              )
            }
            isLast
          />
        </View>
        <View style={styles.disclosureNotice}>
          <AppText style={styles.disclosureText}>
            Post text and images in this app are AI-generated. Review every
            draft carefully before approving it for publishing.
          </AppText>
        </View>

        <AppText style={styles.sectionLabel}>Help & Support</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<HelpCircle size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Help Center & FAQ"
            onPress={() =>
              showComingSoon(
                'Help Center',
                'Our support center will be linked here soon.',
              )
            }
          />
          <SettingsRow
            icon={<Mail size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Contact Support"
            onPress={() =>
              showComingSoon(
                'Contact Support',
                'Reach us at support@example.com once this is live.',
              )
            }
            isLast
          />
        </View>

        <AppText style={styles.sectionLabel}>About</AppText>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<Info size={wp(4.6)} color={COLORS.primaryDark} />}
            label="App Version"
            subtitle={`v${appVersion}`}
            showChevron={false}
          />
          <SettingsRow
            icon={<FileText size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Terms of Service"
            onPress={() =>
              showComingSoon(
                'Terms of Service',
                'Our terms of service will be linked here soon.',
              )
            }
            isLast
          />
        </View>

        <CustomButton
          title="Sign Out"
          onPress={handleSignOut}
          leftIcon={<LogOut size={wp(4.6)} color={COLORS.error} />}
          style={styles.signOutButton}
          textStyle={styles.signOutText}
        />
      </ScrollView>

      <AppModal
        visible={isLinkedInModalVisible}
        onClose={handleCloseLinkedInModal}
        variant="center"
        icon={<Link2 size={wp(7)} color={COLORS.primary} />}
        title={
          linkedInAccount.connected
            ? 'LinkedIn Account Connected'
            : 'Connect LinkedIn'
        }
        message={
          linkedInAccount.connected
            ? `Connected as ${linkedInAccount.memberName}.`
            : 'Connect your LinkedIn profile via LinkedIn OAuth before publishing approved posts.'
        }
        actions={[
          {
            label: linkedInAccount.connected ? 'Disconnect' : 'Connect LinkedIn',
            style: linkedInAccount.connected ? 'destructive' : undefined,
            onPress: linkedInAccount.connected
              ? handleDisconnectLinkedIn
              : handleConnectLinkedIn,
            loading: isLinkedInBusy,
          },
          {
            label: 'Close',
            style: 'cancel',
            onPress: handleCloseLinkedInModal,
          },
        ]}
      />

      <AppModal
        visible={isSignOutModalVisible}
        onClose={handleCloseSignOutModal}
        iconBg={COLORS.errorLight}
        icon={<LogOut size={wp(7)} color={COLORS.error} />}
        title="Sign Out"
        message="Are you sure you want to sign out?"
        actions={[
          {
            label: 'Sign Out',
            style: 'destructive',
            onPress: handleConfirmSignOut,
          },
          {
            label: 'Cancel',
            style: 'cancel',
            onPress: handleCloseSignOutModal,
          },
        ]}
      />
    </SafeAreaView>
  );
};

export default ProfileScreen;
