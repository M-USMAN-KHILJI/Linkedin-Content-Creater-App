export const NOTIFICATION_TYPE = {
  GENERATION_COMPLETE: 'GENERATION_COMPLETE',
  APPROVAL_REQUIRED: 'APPROVAL_REQUIRED',
  PUBLISHED: 'PUBLISHED',
  REJECTED: 'REJECTED',
  FAILED: 'FAILED',
};

export const MOCK_NOTIFICATIONS = [
  {
    id: 'notif_1',
    type: NOTIFICATION_TYPE.APPROVAL_REQUIRED,
    title: 'Approval Required',
    message:
      '"Why Human-in-the-Loop AI Beats Full Automation" is ready for your review.',
    timestamp: '12m ago',
  },
  {
    id: 'notif_2',
    type: NOTIFICATION_TYPE.PUBLISHED,
    title: 'Post Published',
    message:
      '"React Native 0.89 Architecture Notes for Mobile Teams" went live on LinkedIn.',
    timestamp: 'Yesterday',
  },
  {
    id: 'notif_3',
    type: NOTIFICATION_TYPE.REJECTED,
    title: 'Post Rejected',
    message:
      '"Unverified Rumors About Next-Gen Model Pricing" was rejected and will not be published.',
    timestamp: '4d ago',
  },
  {
    id: 'notif_4',
    type: NOTIFICATION_TYPE.GENERATION_COMPLETE,
    title: 'Generation Complete',
    message:
      'Research and drafting finished for "5 Metrics Every B2B SaaS Founder Should Track Weekly".',
    timestamp: '2d ago',
  },
  {
    id: 'notif_5',
    type: NOTIFICATION_TYPE.FAILED,
    title: 'Publishing Failed',
    message:
      'We could not publish your approved post. Your LinkedIn connection may need to be refreshed.',
    timestamp: '5d ago',
  },
];
