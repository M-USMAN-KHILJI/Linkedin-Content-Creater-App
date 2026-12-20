import React from 'react';
import { View } from 'react-native';
import AppText from '../AppText/Index';
import AppTouchable from '../AppTouchable/Index';
import Modal from 'react-native-modal';

import CustomButton from '../../CustomButton/Index';
import { COLORS } from '../../../constants/Display';
import styles from './Style';

/**
 * Generic modal used in place of `Alert.alert` across the app (e.g. LinkedIn
 * connect/disconnect, sign out confirmation). Pass `actions` the same way you
 * would `Alert.alert`'s buttons array: each entry is
 * { label, onPress, style: 'default' | 'cancel' | 'destructive' }.
 *
 * `variant="sheet"` (default) slides up from the bottom; `variant="center"`
 * shows a centered pop-up card instead.
 */
const AppModal = ({
  visible,
  onClose,
  icon,
  iconBg = COLORS.primaryLight,
  title,
  message,
  actions = [],
  dismissible = true,
  variant = 'sheet',
  onModalHide,
}) => {
  const isCentered = variant === 'center';

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={dismissible ? onClose : undefined}
      onBackButtonPress={dismissible ? onClose : undefined}
      animationIn={isCentered ? 'zoomIn' : 'slideInUp'}
      animationOut={isCentered ? 'zoomOut' : 'slideOutDown'}
      backdropOpacity={0.45}
      useNativeDriver
      onModalHide={onModalHide}
      hideModalContentWhileAnimating
      style={isCentered ? styles.modalWrapperCenter : styles.modalWrapper}
    >
      <View style={[styles.card, isCentered && styles.cardCentered]}>
        {icon ? (
          <View style={[styles.iconBadge, { backgroundColor: iconBg }]}>
            {icon}
          </View>
        ) : null}

        {title ? <AppText style={styles.title}>{title}</AppText> : null}
        {message ? <AppText style={styles.message}>{message}</AppText> : null}

        <View style={styles.actionsGroup}>
          {actions.map(action => {
            if (action.style === 'cancel') {
              return (
                <AppTouchable
                  key={action.label}
                  activeOpacity={0.7}
                  onPress={action.onPress}
                  style={styles.cancelButton}
                  accessibilityRole="button"
                >
                  <AppText style={styles.cancelText}>{action.label}</AppText>
                </AppTouchable>
              );
            }

            const isDestructive = action.style === 'destructive';
            return (
              <CustomButton
                key={action.label}
                title={action.label}
                leftIcon={action.icon}
                onPress={action.onPress}
                loading={action.loading}
                disabled={action.disabled}
                style={[
                  styles.actionButton,
                  isDestructive && styles.destructiveButton,
                ]}
                textStyle={isDestructive ? styles.destructiveText : null}
              />
            );
          })}
        </View>
      </View>
    </Modal>
  );
};

export default AppModal;
