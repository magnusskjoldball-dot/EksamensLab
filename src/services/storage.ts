import type { ProgressMetrics, StudentSubmission, SubscriptionState } from '../domain/exam-domain';

const PROGRESS_KEY = 'eksamenslab.progress.v1';
const SUBMISSIONS_KEY = 'eksamenslab.submissions.v1';
const SUBSCRIPTION_KEY = 'eksamenslab.subscription.v1';

const defaultProgress: ProgressMetrics = {
  completedTasks: 0,
  freeTasksUsed: 0,
  averageScore: 0,
  topicBreakdown: [
    { label: 'Makro', score: 7.1 },
    { label: 'Finans', score: 6.4 },
    { label: 'Risiko', score: 6.8 },
  ],
  weeklyChallenge: {
    title: 'Klar 2 oppgaver med inflasjonsfokus',
    progressPct: 40,
    remaining: '3 dager igjen',
  },
};

const defaultSubscription: SubscriptionState = {
  plan: 'free',
  freeTasksRemaining: 5,
  upgradeCtaVisible: true,
};

export const loadProgress = (): ProgressMetrics => {
  const raw = localStorage.getItem(PROGRESS_KEY);
  if (!raw) return defaultProgress;
  return JSON.parse(raw) as ProgressMetrics;
};

export const saveProgress = (progress: ProgressMetrics) => {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

export const loadSubmissions = (): StudentSubmission[] => {
  const raw = localStorage.getItem(SUBMISSIONS_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as StudentSubmission[];
};

export const saveSubmissions = (submissions: StudentSubmission[]) => {
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
};

export const loadSubscription = (): SubscriptionState => {
  const raw = localStorage.getItem(SUBSCRIPTION_KEY);
  if (!raw) return defaultSubscription;
  return JSON.parse(raw) as SubscriptionState;
};

export const saveSubscription = (subscription: SubscriptionState) => {
  localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription));
};

export const updateProgressWithScore = (score0to10: number) => {
  const progress = loadProgress();
  const totalScore = progress.averageScore * progress.completedTasks + score0to10;
  const completedTasks = progress.completedTasks + 1;

  const updated: ProgressMetrics = {
    ...progress,
    completedTasks,
    freeTasksUsed: progress.freeTasksUsed + 1,
    averageScore: Number((totalScore / completedTasks).toFixed(1)),
  };

  saveProgress(updated);
  return updated;
};

export const consumeFreeTask = () => {
  const subscription = loadSubscription();
  if (subscription.plan === 'free') {
    const remaining = Math.max(subscription.freeTasksRemaining - 1, 0);
    const updated: SubscriptionState = {
      ...subscription,
      freeTasksRemaining: remaining,
      upgradeCtaVisible: remaining === 0,
    };
    saveSubscription(updated);
    return updated;
  }
  return subscription;
};

export const canGrade = (): boolean => {
  const subscription = loadSubscription();
  if (subscription.plan === 'pro') return true;
  return subscription.freeTasksRemaining > 0;
};

export const saveDraft = (taskId: string, text: string) => {
  localStorage.setItem(`eksamenslab.draft.${taskId}`, text);
};

export const loadDraft = (taskId: string) => {
  return localStorage.getItem(`eksamenslab.draft.${taskId}`) ?? '';
};
