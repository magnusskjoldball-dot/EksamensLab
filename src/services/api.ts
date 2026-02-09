import type { EconomicSnapshot, ExamTask, GradingResult, ProgressMetrics, StudentSubmission } from '../domain/exam-domain';
import { fixtureGrade, fixtureTask } from '../data/fixtures';
import { getEconomicSnapshot } from './economicSnapshotService';
import {
  canGrade,
  consumeFreeTask,
  loadProgress,
  loadSubmissions,
  saveSubmissions,
  updateProgressWithScore,
} from './storage';

export const fetchSnapshot = async (moduleId: string): Promise<EconomicSnapshot> => {
  return getEconomicSnapshot(moduleId);
};

export const generateTask = async (moduleId: string): Promise<ExamTask> => {
  const snapshot = await getEconomicSnapshot(moduleId);
  return { ...fixtureTask(moduleId), snapshot };
};

export const gradeSubmission = async (taskId: string, answerText: string): Promise<GradingResult> => {
  if (!canGrade()) {
    throw new Error('FREE_TASK_LIMIT');
  }

  const submissionId = `sub-${Date.now()}`;
  const submission: StudentSubmission = {
    id: submissionId,
    taskId,
    answerText,
    charCount: answerText.length,
    createdAt: new Date().toISOString(),
  };

  const existing = loadSubmissions();
  saveSubmissions([submission, ...existing]);

  const grade = fixtureGrade(submissionId);
  updateProgressWithScore(grade.score0to10);
  consumeFreeTask();

  return grade;
};

export const fetchProgress = async (): Promise<ProgressMetrics> => {
  return loadProgress();
};
