import React from 'react';
import { View } from 'react-native';
import AppText from '../AppText/Index';
import { COLORS } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import styles from './Style';

const STATUS_CONFIG = {
  [POST_STATUS.DRAFT]: {
    label: 'Draft',
    bg: COLORS.surfaceMuted,
    text: COLORS.textSecondary,
    border: COLORS.border,
  },
  [POST_STATUS.RESEARCHING]: {
    label: 'Researching',
    bg: COLORS.infoLight,
    text: COLORS.info,
    border: COLORS.infoLight,
  },
  [POST_STATUS.GENERATING]: {
    label: 'Generating',
    bg: COLORS.infoLight,
    text: COLORS.info,
    border: COLORS.infoLight,
  },
  [POST_STATUS.PENDING_APPROVAL]: {
    label: 'Pending Approval',
    bg: COLORS.warningLight,
    text: COLORS.warning,
    border: COLORS.warningLight,
  },
  [POST_STATUS.APPROVED]: {
    label: 'Approved',
    bg: COLORS.primaryLight,
    text: COLORS.primaryDark,
    border: COLORS.primaryLight,
  },
  [POST_STATUS.PUBLISHING]: {
    label: 'Publishing',
    bg: COLORS.primaryLight,
    text: COLORS.primary,
    border: COLORS.primaryLight,
  },
  [POST_STATUS.PUBLISHED]: {
    label: 'Published',
    bg: COLORS.successLight,
    text: COLORS.success,
    border: COLORS.successLight,
  },
  [POST_STATUS.REJECTED]: {
    label: 'Rejected',
    bg: COLORS.errorLight,
    text: COLORS.error,
    border: COLORS.errorLight,
  },
  [POST_STATUS.FAILED]: {
    label: 'Failed',
    bg: COLORS.errorLight,
    text: COLORS.error,
    border: COLORS.errorLight,
  },
};

const StatusBadge = ({ status, style }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG[POST_STATUS.DRAFT];

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg, borderColor: config.border },
        style,
      ]}
    >
      <AppText style={[styles.label, { color: config.text }]}>{config.label}</AppText>
    </View>
  );
};

export default StatusBadge;
