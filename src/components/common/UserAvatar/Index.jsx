import React from 'react';
import { Avatar } from '@kolking/react-native-avatar';

import { COLORS } from '../../../constants/Display';

/** Photo when there is one, otherwise initials and a color derived from the name. */
const UserAvatar = ({ name, uri, size }) => (
  <Avatar
    size={size}
    name={name}
    source={uri ? { uri } : undefined}
    color={COLORS.primary}
    colorize
  />
);

export default UserAvatar;
