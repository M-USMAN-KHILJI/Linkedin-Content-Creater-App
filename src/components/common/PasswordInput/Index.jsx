import React, { forwardRef, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react-native';

import CustomInput from '../../CustomInput/Index';
import { COLORS, wp } from '../../../constants/Display';

/** CustomInput with a lock icon and a show/hide toggle. */
const PasswordInput = forwardRef((props, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const ToggleIcon = isVisible ? Eye : EyeOff;

  return (
    <CustomInput
      ref={ref}
      secureTextEntry={!isVisible}
      autoCapitalize="none"
      leftIcon={<Lock size={wp(5)} color={COLORS.textPrimary} />}
      rightIcon={<ToggleIcon size={wp(5)} color={COLORS.textPrimary} />}
      onRightIconPress={() => setIsVisible(prev => !prev)}
      {...props}
    />
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;
