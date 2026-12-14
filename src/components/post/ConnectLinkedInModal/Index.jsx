import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import Modal from 'react-native-modal';
import { Link2, ShieldAlert } from 'lucide-react-native';

import CustomButton from '../../CustomButton/Index';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const ConnectLinkedInModal = ({
  visible,
  onClose,
  onConnect,
  connecting = false,
}) => {
  return (
    <Modal
      isVisible={visible}
      onBackdropPress={connecting ? undefined : onClose}
      onBackButtonPress={connecting ? undefined : onClose}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      backdropOpacity={0.45}
      useNativeDriver
      hideModalContentWhileAnimating
      style={styles.modalWrapper}
    >
      <View style={styles.card}>
        <View style={styles.iconBadge}>
          <Link2 size={wp(7)} color={COLORS.primary} />
        </View>

        <AppText style={styles.title}>Connect Your LinkedIn Account</AppText>
        <AppText style={styles.message}>
          You need to connect LinkedIn before AI can generate and publish
          posts on your behalf. This only takes a moment.
        </AppText>

        <View style={styles.noticeRow}>
          <ShieldAlert size={wp(4)} color={COLORS.primaryDark} />
          <AppText style={styles.noticeText}>
            Nothing is posted without your review and approval.
          </AppText>
        </View>

        <CustomButton
          title={connecting ? 'Connecting...' : 'Continue with LinkedIn'}
          onPress={onConnect}
          loading={connecting}
          disabled={connecting}
          leftIcon={
            connecting ? null : (
              <View style={styles.badgeMini}>
                <AppText style={styles.badgeMiniText}>in</AppText>
              </View>
            )
          }
        />

        <AppTouchable
          activeOpacity={0.7}
          onPress={onClose}
          disabled={connecting}
          style={styles.cancelButton}
          accessibilityRole="button"
        >
          <AppText style={styles.cancelText}>Not Now</AppText>
        </AppTouchable>
      </View>
    </Modal>
  );
};

export default ConnectLinkedInModal;
