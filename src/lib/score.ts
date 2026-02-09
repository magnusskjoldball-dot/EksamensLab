import type { RubricCriterion } from '../domain/exam-domain';

export const calculateScore0to10 = (criteria: RubricCriterion[], earnedPoints: number[]): number => {
  const totalPossible = criteria.reduce((sum, criterion) => sum + criterion.maxPoints, 0);
  const totalEarned = earnedPoints.reduce((sum, points) => sum + points, 0);
  if (totalPossible === 0) return 0;
  const normalized = (totalEarned / totalPossible) * 10;
  return Number(normalized.toFixed(1));
};
