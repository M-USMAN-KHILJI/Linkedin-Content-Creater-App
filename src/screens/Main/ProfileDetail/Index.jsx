import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import {
  ArrowLeft,
  Camera,
  CircleAlert,
  Image as ImageIcon,
  Lock,
  Mail,
  Trash2,
  User,
} from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import CustomButton from '../../../components/CustomButton/Index';
import CustomInput from '../../../components/CustomInput/Index';
import EditableAvatar from '../../../components/profile/EditableAvatar/Index';
import LinkedInAccountCard from '../../../components/profile/LinkedInAccountCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useToast } from '../../../context/ToastContext';
import { getApiErrorMessage } from '../../../services/api/client';
import { saveProfile } from '../../../services/users/usersApi';
import { updateProfile } from '../../../store/slices/userSlice';
import styles from './Style';

const PHOTO_OPTIONS = {
  mediaType: 'photo',
  maxWidth: 800,
  maxHeight: 800,
  quality: 0.8,
  includeBase64: true,
};

const ProfileDetailScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const user = useSelector(state => state.user);
  const linkedIn = useSelector(state => state.linkedin);

  const [name, setName] = useState(user.name);
  const [avatarUri, setAvatarUri] = useState(user.avatarUri);
  const [photoBase64, setPhotoBase64] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSheetVisible, setIsSheetVisible] = useState(false);
  const [pendingSource, setPendingSource] = useState(null);
  const [photoError, setPhotoError] = useState('');

  const trimmedName = name.trim();
  const isDirty = trimmedName !== user.name || avatarUri !== user.avatarUri;
  const canSave = isDirty && trimmedName.length > 0 && !isSaving;

  const chooseSource = source => {
    setPendingSource(source);
    setIsSheetVisible(false);
  };

  // The camera and gallery are opened only after the sheet has fully closed,
  // because iOS cannot present them over a closing modal.
  const handleSheetHidden = async () => {
    if (!pendingSource) {
      return;
    }
    setPendingSource(null);

    const isCamera = pendingSource === 'camera';
    const failureMessage = isCamera
      ? 'The camera could not be opened. Check that this device has a camera and that the app is allowed to use it.'
      : 'Your photos could not be opened. Check that the app is allowed to access them.';

    try {
      const result = isCamera
        ? await launchCamera({ ...PHOTO_OPTIONS, cameraType: 'front' })
        : await launchImageLibrary({ ...PHOTO_OPTIONS, selectionLimit: 1 });

      if (result.errorCode) {
        setPhotoError(failureMessage);
      } else if (!result.didCancel && result.assets?.[0]?.uri) {
        setAvatarUri(result.assets[0].uri);
        setPhotoBase64(result.assets[0].base64);
      }
    } catch (error) {
      setPhotoError(failureMessage);
    }
  };

  const handleRemovePhoto = () => {
    setAvatarUri(null);
    setPhotoBase64(null);
    setIsSheetVisible(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const profile = await saveProfile({
        name: trimmedName,
        photoBase64: photoBase64 || undefined,
        removePhoto: !avatarUri && Boolean(user.avatarUri),
      });
      dispatch(updateProfile(profile));
      navigation.goBack();
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
      setIsSaving(false);
    }
  };

  const sheetActions = [
    {
      label: 'Take Photo',
      icon: <Camera size={wp(4.8)} color={COLORS.white} />,
      onPress: () => chooseSource('camera'),
    },
    {
      label: 'Choose from Device',
      icon: <ImageIcon size={wp(4.8)} color={COLORS.white} />,
      onPress: () => chooseSource('library'),
    },
    ...(avatarUri
      ? [
          {
            label: 'Remove Photo',
            style: 'destructive',
            icon: <Trash2 size={wp(4.8)} color={COLORS.error} />,
            onPress: handleRemovePhoto,
          },
        ]
      : []),
    { label: 'Cancel', style: 'cancel', onPress: () => setIsSheetVisible(false) },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <AppTouchable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={wp(5.4)} color={COLORS.textPrimary} />
        </AppTouchable>
        <AppText style={styles.headerTitle}>Profile Details</AppText>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.avatarSection}>
            <EditableAvatar
              name={user.name}
              uri={user.avatarUri}
              onPress={() => setIsSheetVisible(true)}
            />
            <AppText style={styles.avatarHint}>
              {avatarUri === user.avatarUri
                ? 'Tap the photo to change it'
                : 'Tap Save Changes to update your photo'}
            </AppText>
          </View>

          <AppText style={styles.label}>Username</AppText>
          <CustomInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            accessibilityLabel="Username"
            autoCapitalize="words"
            maxLength={50}
            leftIcon={<User size={wp(4.8)} color={COLORS.mutedText} />}
            error={trimmedName ? '' : 'Enter a username.'}
          />

          <AppText style={styles.label}>Email</AppText>
          <View style={styles.readOnlyField}>
            <Mail size={wp(4.8)} color={COLORS.mutedText} />
            <AppText style={styles.readOnlyText} numberOfLines={1}>
              {user.email}
            </AppText>
            <Lock size={wp(4)} color={COLORS.mutedText} />
          </View>
          <AppText style={styles.helperText}>Your email cannot be changed.</AppText>

          <AppText style={styles.sectionLabel}>LinkedIn Account</AppText>
          <LinkedInAccountCard
            connected={linkedIn.connected}
            name={linkedIn.memberName}
            email={linkedIn.email}
            avatarUrl={linkedIn.avatarUrl}
          />
        </ScrollView>

        <View style={styles.footer}>
          <CustomButton title="Save Changes" onPress={handleSave} loading={isSaving} disabled={!canSave} />
        </View>
      </KeyboardAvoidingView>

      <AppModal
        visible={isSheetVisible}
        onClose={() => setIsSheetVisible(false)}
        onModalHide={handleSheetHidden}
        title="Profile Photo"
        message="Take a new picture or import one from your device."
        actions={sheetActions}
      />

      <AppModal
        visible={Boolean(photoError)}
        onClose={() => setPhotoError('')}
        variant="center"
        iconBg={COLORS.errorLight}
        icon={<CircleAlert size={wp(7)} color={COLORS.error} />}
        title="Photo Not Added"
        message={photoError}
        actions={[{ label: 'OK', onPress: () => setPhotoError('') }]}
      />
    </SafeAreaView>
  );
};

export default ProfileDetailScreen;
