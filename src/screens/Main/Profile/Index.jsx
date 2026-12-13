import React, { useState } from 'react';
import { Alert, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { Avatar } from '@kolking/react-native-avatar';
import {
  Bell,
  FileText,
  HelpCircle,
  Info,
  LogOut,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react-native';

import CustomButton from '../../../components/CustomButton/Index';
import LinkedInStatusCard from '../../../components/dashboard/LinkedInStatusCard/Index';
import SettingsRow from '../../../components/common/SettingsRow/Index';
import { COLORS, wp } from '../../../constants/Display';
import { version as appVersion } from '../../../../package.json';
import { toggleLinkedInConnection } from '../../../store/slices/linkedinSlice';
import styles from './Style';

const MOCK_USER = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
};

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const linkedInAccount = useSelector(state => state.linkedin);

  const [pushEnabled, setPushEnabled] = useState(true);
  const [notifyGeneration, setNotifyGeneration] = useState(true);
  const [notifyApproval, setNotifyApproval] = useState(true);
  const [notifyPublished, setNotifyPublished] = useState(true);
  const [notifyRejectedFailed, setNotifyRejectedFailed] = useState(true);

  const showComingSoon = (title, message) => {
    Alert.alert(title, message || 'This will be available in a future update.');
  };

  const handleLinkedInPress = () => {
    Alert.alert(
      linkedInAccount.connected
        ? 'LinkedIn Account Connected'
        : 'Connect LinkedIn',
      linkedInAccount.connected
        ? `Connected as ${linkedInAccount.memberName}. Full OAuth management will live on a dedicated LinkedIn Account screen.`
        : 'Connect your LinkedIn profile via backend OAuth before publishing approved posts.',
      [
        {
          text: linkedInAccount.connected
            ? 'Simulate Disconnect'
            : 'Simulate Connect',
          onPress: () => dispatch(toggleLinkedInConnection()),
        },
        { text: 'Close', style: 'cancel' },
      ],
    );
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
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => navigation?.getParent?.()?.replace?.('Login'),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Profile & Settings</Text>

        <View style={styles.profileCard}>
          <Avatar
            size={wp(16)}
            name={MOCK_USER.name}
            color={COLORS.primary}
            colorize
          />
          <View style={styles.profileTextGroup}>
            <Text style={styles.profileName}>{MOCK_USER.name}</Text>
            <Text style={styles.profileEmail}>{MOCK_USER.email}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>LinkedIn Account</Text>
        <LinkedInStatusCard
          connected={linkedInAccount.connected}
          memberName={linkedInAccount.memberName}
          headline={linkedInAccount.headline}
          onPress={handleLinkedInPress}
        />

        <Text style={styles.sectionLabel}>Notification Preferences</Text>
        <View style={styles.sectionCard}>
          <SettingsRow
            icon={<Bell size={wp(4.6)} color={COLORS.primaryDark} />}
            label="Notification History"
            subtitle="See past generation, approval, and publishing alerts"
            onPress={() =>
              showComingSoon(
                'Notification History',
                'A dedicated Notifications screen listing every alert is coming next.',
              )
            }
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

        <Text style={styles.sectionLabel}>Content Preferences</Text>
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

        <Text style={styles.sectionLabel}>Privacy & Data</Text>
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
          <Text style={styles.disclosureText}>
            Post text and images in this app are AI-generated. Review every
            draft carefully before approving it for publishing.
          </Text>
        </View>

        <Text style={styles.sectionLabel}>Help & Support</Text>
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

        <Text style={styles.sectionLabel}>About</Text>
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
    </SafeAreaView>
  );
};

export default ProfileScreen;
