import React from 'react';
import { Sparkles } from 'lucide-react-native';
import TabPlaceholder from '../../../components/common/TabPlaceholder/Index';
import { COLORS, wp } from '../../../constants/Display';

const CreatePostScreen = ({ navigation }) => {
  return (
    <TabPlaceholder
      icon={<Sparkles size={wp(9)} color={COLORS.primary} />}
      title="Create LinkedIn Post"
      subtitle="Next phase: enter a topic, audience, tone, length, and extra instructions to start AI research and image generation."
      actionTitle="Back to Dashboard"
      onActionPress={() => navigation?.navigate?.('Home')}
    />
  );
};

export default CreatePostScreen;
