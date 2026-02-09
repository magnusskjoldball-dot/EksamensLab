import { describe, expect, it } from 'vitest';
import { calculateScore0to10 } from './score';
import type { RubricCriterion } from '../domain/exam-domain';

describe('calculateScore0to10', () => {
  it('maps criterion points to 0-10 scale', () => {
    const criteria: RubricCriterion[] = [
      { id: 'a', label: 'A', maxPoints: 4, description: '' },
      { id: 'b', label: 'B', maxPoints: 6, description: '' },
    ];

    const score = calculateScore0to10(criteria, [3, 5]);
    expect(score).toBe(8.0);
  });
});
