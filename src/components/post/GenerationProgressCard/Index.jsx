import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const STAGES = [
  { key: 'RESEARCHING', label: 'Researching verified web sources' },
  { key: 'DRAFTING', label: 'Drafting LinkedIn post & hashtags' },
  { key: 'IMAGE', label: 'Generating matching post image' },
];

const GenerationProgressCard = ({ currentStageIndex = 0 }) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <ActivityIndicator size="small" color={COLORS.primary} />
        <Text style={styles.title}>AI is creating your post...</Text>
      </View>

      {STAGES.map((stage, index) => {
        const isDone = index < currentStageIndex;
        const isActive = index === currentStageIndex;

        return (
          <View key={stage.key} style={styles.stageRow}>
            {isDone ? (
              <CheckCircle2 size={wp(4.5)} color={COLORS.success} />
            ) : (
              <View
                style={[
                  styles.dot,
                  isActive ? styles.dotActive : styles.dotPending,
                ]}
              />
            )}
            <Text
              style={[
                styles.stageText,
                isDone && styles.stageDone,
                isActive && styles.stageActive,
              ]}
            >
              {stage.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default GenerationProgressCard;
