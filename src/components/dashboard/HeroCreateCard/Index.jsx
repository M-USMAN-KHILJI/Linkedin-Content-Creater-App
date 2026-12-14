import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { Plus, ShieldCheck, Wand2 } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import styles from './Style';

const HeroCreateCard = ({ onCreatePress }) => {
  return (
    <View style={styles.card}>
      <View style={styles.decorCircleLarge} />
      <View style={styles.decorCircleSmall} />

      <View style={styles.topBadge}>
        <Wand2 size={wp(3.6)} color={COLORS.primary} />
        <AppText style={styles.topBadgeText}>AI Research + Visual Studio</AppText>
      </View>

      <AppText style={styles.title}>Create Your Next LinkedIn Post</AppText>
      <AppText style={styles.subtitle}>
        Enter a topic—AI researches verified sources, drafts your post, and
        generates a matching image for your approval.
      </AppText>

      <AppTouchable
        activeOpacity={0.88}
        onPress={onCreatePress}
        style={styles.ctaButton}
        accessibilityRole="button"
      >
        <Plus size={wp(5)} color={COLORS.primary} />
        <AppText style={styles.ctaText}>Create Post</AppText>
      </AppTouchable>

      <View style={styles.safetyRow}>
        <ShieldCheck size={wp(3.8)} color={COLORS.primaryLight} />
        <AppText style={styles.safetyText}>
          Nothing is published without your explicit approval
        </AppText>
      </View>
    </View>
  );
};

export default HeroCreateCard;
