import { afterEach, describe, expect, it } from 'vitest';
import { canGrade, consumeFreeTask, loadSubscription, saveSubscription } from '../services/storage';

const resetStorage = () => {
  localStorage.clear();
};

afterEach(resetStorage);

describe('freemium gating', () => {
  it('increments free usage only after grading consumption', () => {
    const initial = loadSubscription();
    expect(initial.freeTasksRemaining).toBe(5);

    consumeFreeTask();
    const updated = loadSubscription();
    expect(updated.freeTasksRemaining).toBe(4);
  });

  it('activates gate on attempt 6 for free users', () => {
    saveSubscription({ plan: 'free', freeTasksRemaining: 5, upgradeCtaVisible: false });

    for (let i = 0; i < 5; i += 1) {
      consumeFreeTask();
    }

    const afterFive = loadSubscription();
    expect(afterFive.freeTasksRemaining).toBe(0);
    expect(canGrade()).toBe(false);
  });
});
