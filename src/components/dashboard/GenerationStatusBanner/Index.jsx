import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import StatusBadge from '../../common/StatusBadge/Index';
import styles from './Style';

const GenerationStatusBanner = ({ job, onPress }) => {
  if (!job) {
    return null;
  }

  return (
    <TouchableOpacity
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
            <Text style={styles.jobIdText}>{job.stageLabel}</Text>
          </View>
          <Text style={styles.topicText} numberOfLines={1}>
            {job.topic}
          </Text>
        </View>
      </View>

      <ChevronRight size={wp(4.8)} color={COLORS.primary} />
    </TouchableOpacity>
  );
};

export default GenerationStatusBanner;
