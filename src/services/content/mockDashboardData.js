export const POST_STATUS = {
  DRAFT: 'DRAFT',
  RESEARCHING: 'RESEARCHING',
  GENERATING: 'GENERATING',
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  APPROVED: 'APPROVED',
  PUBLISHING: 'PUBLISHING',
  PUBLISHED: 'PUBLISHED',
  REJECTED: 'REJECTED',
  FAILED: 'FAILED',
};

export const MOCK_LINKEDIN_CONNECTION = {
  connected: true,
  memberName: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  // Filled by the backend from LinkedIn's profile picture once OAuth exists.
  avatarUrl: null,
  headline: 'Senior Product & AI Strategist',
};

export const MOCK_ACTIVE_JOB = {
  jobId: 'job_104',
  topic: 'AI Agents in Enterprise Customer Support',
  status: POST_STATUS.RESEARCHING,
  stageLabel: 'Researching verified web sources...',
};

export const MOCK_POSTS = [
  {
    postId: 'post_201',
    jobId: 'job_103',
    topic: 'Why Human-in-the-Loop AI Beats Full Automation',
    postText:
      'AI drafts faster than ever, but brand trust still depends on human judgment. Here is our 3-step review checklist before publishing any AI-assisted LinkedIn post...',
    status: POST_STATUS.PENDING_APPROVAL,
    version: 2,
    sourcesCount: 4,
    updatedAt: '12m ago',
  },
  {
    postId: 'post_202',
    jobId: 'job_102',
    topic: 'React Native 0.89 Architecture Notes for Mobile Teams',
    postText:
      'Shipping cross-platform mobile apps in 2026 requires clean boundaries between UI state, typed API contracts, and native capabilities...',
    status: POST_STATUS.PUBLISHED,
    version: 1,
    sourcesCount: 3,
    updatedAt: 'Yesterday',
  },
  {
    postId: 'post_203',
    jobId: 'job_101',
    topic: '5 Metrics Every B2B SaaS Founder Should Track Weekly',
    postText:
      'Vanity impressions rarely correlate with pipeline. Focus on net retention, activation velocity, and qualified inbound replies...',
    status: POST_STATUS.DRAFT,
    version: 1,
    sourcesCount: 2,
    updatedAt: '2d ago',
  },
  {
    postId: 'post_204',
    jobId: 'job_100',
    topic: 'Unverified Rumors About Next-Gen Model Pricing',
    postText:
      'Draft discarded because primary source links could not be verified during review.',
    status: POST_STATUS.REJECTED,
    version: 1,
    sourcesCount: 0,
    updatedAt: '4d ago',
  },
];
