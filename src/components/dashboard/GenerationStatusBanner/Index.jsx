import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import StatusBadge from '../../common/StatusBadge/Index';
import styles from './Style';

const GenerationStatusBanner = ({ job, onPress }) => {
  if (!job) {
    return null;
  }

  return (
    <AppTouchable
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.banner}
      accessibilityRole="button"
    >
      <View style={styles.leftRow}>
        <View style={styles.spinnerBox}>
          <ActivityIndicator size="small" color={COLORS.primary} />
        </View>
        <View style={styles.textGroup}>
          <View style={styles.headerRow}>
            <StatusBadge status={job.status} />
            <AppText style={styles.jobIdText}>{job.stageLabel}</AppText>
          </View>
          <AppText style={styles.topicText} numberOfLines={1}>
            {job.topic}
          </AppText>
        </View>
      </View>

      <ChevronRight size={wp(4.8)} color={COLORS.primary} />
    </AppTouchable>
  );
};

export default GenerationStatusBanner;
