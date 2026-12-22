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
import { updateProfile } from '../../../store/slices/userSlice';
import { saveNotificationPreferences } from '../../../services/users/usersApi';
import { signOut } from '../../../utils/signOut';
import styles from './Style';

const POST_ALERTS = [
  {
    key: 'postReady',
    label: 'Post Ready for Review',
    subtitle: 'A new draft is finished and needs your approval',
  },
  {
    key: 'published',
    label: 'Published',
    subtitle: 'Your post went live on LinkedIn',
  },
  {
    key: 'rejectedFailed',
    label: 'Rejected / Failed',
    subtitle: 'A post was rejected or publishing failed',
  },
];

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const user = useSelector(state => state.user);
  const preferences = user.notificationPreferences;
  const linkedInAccount = useSelector(state => state.linkedin);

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

  // Shows the change at once, then keeps what the backend saved (or undoes it).
  const handlePreferenceChange = async changes => {
    const previous = user.notificationPreferences;
    const next = { ...previous, ...changes };
    dispatch(updateProfile({ notificationPreferences: next }));
    try {
      const { notificationPreferences } = await saveNotificationPreferences(next);
      dispatch(updateProfile({ notificationPreferences }));
    } catch (error) {
      dispatch(updateProfile({ notificationPreferences: previous }));
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  const handleSignOut = () => {
    setIsSignOutModalVisible(true);
  };

  const handleCloseSignOutModal = () => {
    setIsSignOutModalVisible(false);
  };

  const handleConfirmSignOut = async () => {
    setIsSignOutModalVisible(false);
    await signOut(dispatch);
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
            switchValue={Boolean(preferences?.pushEnabled)}
            onSwitchChange={pushEnabled => handlePreferenceChange({ pushEnabled })}
            disabled={!preferences}
          />
          {POST_ALERTS.map(({ key, label, subtitle }, index) => (
            <SettingsRow
              key={key}
              label={label}
              subtitle={subtitle}
              switchValue={Boolean(preferences?.pushEnabled && preferences[key])}
              onSwitchChange={value => handlePreferenceChange({ [key]: value })}
              disabled={!preferences?.pushEnabled}
              isLast={index === POST_ALERTS.length - 1}
            />
          ))}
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
                'Contact details will be added here soon.',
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
