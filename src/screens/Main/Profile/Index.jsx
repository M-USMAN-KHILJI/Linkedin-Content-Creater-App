import React from 'react';
import { User } from 'lucide-react-native';
import TabPlaceholder from '../../../components/common/TabPlaceholder/Index';
import { COLORS, wp } from '../../../constants/Display';

const ProfileScreen = ({ navigation }) => {
  return (
    <TabPlaceholder
      icon={<User size={wp(9)} color={COLORS.primary} />}
      title="Profile & Settings"
      subtitle="Next phase: manage your app profile, LinkedIn OAuth connection, notifications, and sign out."
      actionTitle="Sign Out (Preview)"
      onActionPress={() => navigation?.getParent?.()?.replace?.('Login')}
    />
  );
};

export default ProfileScreen;
