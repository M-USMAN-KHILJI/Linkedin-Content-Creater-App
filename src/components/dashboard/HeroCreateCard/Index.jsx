import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
        <Text style={styles.topBadgeText}>AI Research + Visual Studio</Text>
      </View>

      <Text style={styles.title}>Create Your Next LinkedIn Post</Text>
      <Text style={styles.subtitle}>
        Enter a topic—AI researches verified sources, drafts your post, and
        generates a matching image for your approval.
      </Text>

      <TouchableOpacity
        activeOpacity={0.88}
        onPress={onCreatePress}
        style={styles.ctaButton}
        accessibilityRole="button"
      >
        <Plus size={wp(5)} color={COLORS.primary} />
        <Text style={styles.ctaText}>Create Post</Text>
      </TouchableOpacity>

      <View style={styles.safetyRow}>
        <ShieldCheck size={wp(3.8)} color={COLORS.primaryLight} />
        <Text style={styles.safetyText}>
          Nothing is published without your explicit approval
        </Text>
      </View>
    </View>
  );
};

export default HeroCreateCard;
