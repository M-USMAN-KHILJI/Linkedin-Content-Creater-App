import React, { useRef, useState } from 'react';
import { Keyboard, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import { CircleCheck, KeyRound } from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import PasswordInput from '../../../components/common/PasswordInput/Index';
import AuthHeroHeader from '../../../components/AuthHeroHeader/Index';
import AuthScreenContainer from '../../../components/AuthScreenContainer/Index';
import CustomButton from '../../../components/CustomButton/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useAuthForm } from '../../../hooks/useAuthForm';
import { getApiErrorMessage } from '../../../services/api/client';
import { changePassword } from '../../../services/auth/authApi';
import { changePasswordSchema } from '../../../utils/authValidation';
import styles from './Style';

const INITIAL_VALUES = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const ChangePasswordScreen = ({ navigation }) => {
  const currentRef = useRef(null);
  const newRef = useRef(null);
  const confirmRef = useRef(null);

  const [currentError, setCurrentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);

  const { values, errors, setFieldValue, handleBlur, validateAll, resetForm } =
    useAuthForm(changePasswordSchema, INITIAL_VALUES);

  const handleSubmit = async () => {
    const result = validateAll();

    if (!result.success) {
      if (result.errors.currentPassword) {
        currentRef.current?.focus();
      } else if (result.errors.newPassword) {
        newRef.current?.focus();
      } else if (result.errors.confirmPassword) {
        confirmRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword({
        currentPassword: result.data.currentPassword,
        newPassword: result.data.newPassword,
      });
      Keyboard.dismiss();
      resetForm();
      setIsSuccessVisible(true);
    } catch (error) {
      setCurrentError(getApiErrorMessage(error));
      currentRef.current?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDone = () => {
    setIsSuccessVisible(false);
    navigation.goBack();
  };

  return (
    <AuthScreenContainer contentContainerStyle={styles.scrollContent}>
      <AuthHeroHeader
        icon={<KeyRound size={wp(11)} color={COLORS.primary} />}
        title="Change Password"
        subtitle="Enter your current password, then choose a new one."
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.form}>
        <PasswordInput
          ref={currentRef}
          value={values.currentPassword}
          onChangeText={text => {
            setCurrentError('');
            setFieldValue('currentPassword', text);
          }}
          onBlur={() => handleBlur('currentPassword')}
          placeholder="Current password"
          textContentType="password"
          autoComplete="password"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => newRef.current?.focus()}
          error={errors.currentPassword || currentError}
        />

        <PasswordInput
          ref={newRef}
          value={values.newPassword}
          onChangeText={text => setFieldValue('newPassword', text)}
          onBlur={() => handleBlur('newPassword')}
          placeholder="New password"
          textContentType="newPassword"
          autoComplete="password-new"
          returnKeyType="next"
          blurOnSubmit={false}
          onSubmitEditing={() => confirmRef.current?.focus()}
          error={errors.newPassword}
        />
        <AppText style={styles.hint}>
          At least 8 characters, with an uppercase letter, a lowercase letter and
          a number.
        </AppText>

        <PasswordInput
          ref={confirmRef}
          value={values.confirmPassword}
          onChangeText={text => setFieldValue('confirmPassword', text)}
          onBlur={() => handleBlur('confirmPassword')}
          placeholder="Re-enter new password"
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
          error={errors.confirmPassword}
        />

        <CustomButton
          title="Update Password"
          onPress={handleSubmit}
          loading={isSubmitting}
          disabled={isSubmitting}
          style={styles.submitButton}
        />
      </View>

      <AppModal
        visible={isSuccessVisible}
        onClose={handleDone}
        variant="center"
        iconBg={COLORS.successLight}
        icon={<CircleCheck size={wp(7)} color={COLORS.success} />}
        title="Password Updated"
        message="Your password has been changed."
        actions={[{ label: 'Done', onPress: handleDone }]}
      />
    </AuthScreenContainer>
  );
};

export default ChangePasswordScreen;
