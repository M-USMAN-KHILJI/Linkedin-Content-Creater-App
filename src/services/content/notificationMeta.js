import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  LogIn,
  Sparkles,
  XCircle,
} from 'lucide-react-native';
import { COLORS } from '../../constants/Display';

export const NOTIFICATION_TYPE = {
  LOGIN: 'LOGIN',
  POST_CREATED: 'POST_CREATED',
  POST_ACCEPTED: 'POST_ACCEPTED',
  POST_REJECTED: 'POST_REJECTED',
  POST_FAILED: 'POST_FAILED',
  POST_PUBLISHED: 'POST_PUBLISHED',
  PASSWORD_CHANGED: 'PASSWORD_CHANGED',
};

export const NOTIFICATION_TYPE_META = {
  [NOTIFICATION_TYPE.LOGIN]: {
    icon: LogIn,
    color: COLORS.primary,
    bg: COLORS.primaryLight,
  },
  [NOTIFICATION_TYPE.POST_CREATED]: {
    icon: Sparkles,
    color: COLORS.primary,
    bg: COLORS.primaryLight,
  },
  [NOTIFICATION_TYPE.POST_ACCEPTED]: {
    icon: CheckCircle2,
    color: COLORS.success,
    bg: COLORS.successLight,
  },
  [NOTIFICATION_TYPE.POST_PUBLISHED]: {
    icon: CheckCircle2,
    color: COLORS.success,
    bg: COLORS.successLight,
  },
  [NOTIFICATION_TYPE.POST_REJECTED]: {
    icon: XCircle,
    color: COLORS.error,
    bg: COLORS.errorLight,
  },
  [NOTIFICATION_TYPE.POST_FAILED]: {
    icon: AlertTriangle,
    color: COLORS.error,
    bg: COLORS.errorLight,
  },
  [NOTIFICATION_TYPE.PASSWORD_CHANGED]: {
    icon: KeyRound,
    color: COLORS.warning,
    bg: COLORS.warningLight,
  },
};

export const getNotificationMeta = type =>
  NOTIFICATION_TYPE_META[type] ||
  NOTIFICATION_TYPE_META[NOTIFICATION_TYPE.POST_CREATED];
