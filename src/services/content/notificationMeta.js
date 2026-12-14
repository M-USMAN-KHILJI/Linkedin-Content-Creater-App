import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  XCircle,
} from 'lucide-react-native';
import { COLORS } from '../../constants/Display';
import { NOTIFICATION_TYPE } from './mockNotifications';

export const NOTIFICATION_TYPE_META = {
  [NOTIFICATION_TYPE.GENERATION_COMPLETE]: {
    icon: Sparkles,
    color: COLORS.primary,
    bg: COLORS.primaryLight,
  },
  [NOTIFICATION_TYPE.APPROVAL_REQUIRED]: {
    icon: Clock,
    color: COLORS.warning,
    bg: COLORS.warningLight,
  },
  [NOTIFICATION_TYPE.PUBLISHED]: {
    icon: CheckCircle2,
    color: COLORS.success,
    bg: COLORS.successLight,
  },
  [NOTIFICATION_TYPE.REJECTED]: {
    icon: XCircle,
    color: COLORS.error,
    bg: COLORS.errorLight,
  },
  [NOTIFICATION_TYPE.FAILED]: {
    icon: AlertTriangle,
    color: COLORS.error,
    bg: COLORS.errorLight,
  },
};

export const getNotificationMeta = type =>
  NOTIFICATION_TYPE_META[type] ||
  NOTIFICATION_TYPE_META[NOTIFICATION_TYPE.GENERATION_COMPLETE];
