export type School = 'BI' | 'NHH' | 'CBS';
export type Track = 'samfunnsokonomi' | 'finance' | 'capm' | 'dcf' | 'portfolio';

export interface SourceRef {
  id: string;
  title: string;
  url: string;
}

export interface CourseModule {
  id: string;
  school: School;
  code: string;
  title: string;
  track: Track;
}

export interface EconomicSnapshot {
  timestamp: string;
  gdpGrowth: number;
  consumptionGrowth: number;
  investmentGrowth: number;
  inflation: number;
  policyRate: number;
  sources: SourceRef[];
  provenance: 'live' | 'fixture';
}

export interface RubricCriterion {
  id: string;
  label: string;
  maxPoints: number;
  description: string;
}

export interface ExamTask {
  id: string;
  moduleId: string;
  title: string;
  prompt: string;
  weightPct: number;
  timeLimitMin: number;
  snapshot: EconomicSnapshot;
  rubric: RubricCriterion[];
}

export interface StudentSubmission {
  id: string;
  taskId: string;
  answerText: string;
  charCount: number;
  createdAt: string;
}

export interface CriterionScore {
  id: string;
  points: number;
  maxPoints: number;
  rationale: string;
}

export interface GradingResult {
  submissionId: string;
  score0to10: number;
  overallAssessment: string;
  criterionScores: CriterionScore[];
  strengths: string[];
  missingLinks: string[];
  aGradeTips: string[];
  suggestedImprovements: string[];
  charts: { title: string; description: string }[];
  sources: SourceRef[];
}

export interface ProgressMetrics {
  completedTasks: number;
  freeTasksUsed: number;
  averageScore: number;
  topicBreakdown: { label: string; score: number }[];
  weeklyChallenge: {
    title: string;
    progressPct: number;
    remaining: string;
  };
}

export interface SubscriptionState {
  plan: 'free' | 'pro';
  freeTasksRemaining: number;
  upgradeCtaVisible: boolean;
}
