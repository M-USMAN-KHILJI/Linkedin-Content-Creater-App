import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import { CircleCheck, Link2Off } from 'lucide-react-native';

import UserAvatar from '../../common/UserAvatar/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const LinkedInAccountCard = ({ connected, name, email, avatarUrl }) => {
  if (!connected) {
    return (
      <View style={[styles.card, styles.row]}>
        <Link2Off size={wp(6)} color={COLORS.mutedText} />
        <AppText style={styles.emptyText}>
          No LinkedIn account is connected. You can connect one from the Profile
          screen.
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <UserAvatar name={name} uri={avatarUrl} size={wp(14)} />
        <View style={styles.textGroup}>
          <AppText style={styles.name}>{name}</AppText>
          <AppText style={styles.email}>{email}</AppText>
        </View>
      </View>
      <View style={styles.status}>
        <CircleCheck size={wp(3.8)} color={COLORS.success} />
        <AppText style={styles.statusText}>Connected</AppText>
      </View>
    </View>
  );
};

export default LinkedInAccountCard;
