import React from 'react';
import { FileText } from 'lucide-react-native';
import TabPlaceholder from '../../../components/common/TabPlaceholder/Index';
import { COLORS, wp } from '../../../constants/Display';

const PostsScreen = ({ navigation, route }) => {
  const filterStatus = route?.params?.filterStatus;

  return (
    <TabPlaceholder
      icon={<FileText size={wp(9)} color={COLORS.primary} />}
      title={filterStatus ? `Posts • ${filterStatus}` : 'Posts Library'}
      subtitle="Next phase: browse Drafts, Pending Approval, Published, and Rejected posts with version-aware review."
      actionTitle="Back to Dashboard"
      onActionPress={() => navigation?.navigate?.('Home')}
    />
  );
};

export default PostsScreen;
