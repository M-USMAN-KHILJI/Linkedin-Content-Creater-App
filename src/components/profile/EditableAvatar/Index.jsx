import React from 'react';
import { View } from 'react-native';
import AppTouchable from '../../common/AppTouchable/Index';
import { Camera } from 'lucide-react-native';

import UserAvatar from '../../common/UserAvatar/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const EditableAvatar = ({ name, uri, onPress }) => (
  <AppTouchable
    activeOpacity={0.8}
    onPress={onPress}
    style={styles.ring}
    accessibilityRole="button"
    accessibilityLabel="Change profile photo"
  >
    <UserAvatar name={name} uri={uri} size={wp(28)} />
    <View style={styles.badge}>
      <Camera size={wp(4.4)} color={COLORS.white} />
    </View>
  </AppTouchable>
);

export default EditableAvatar;
