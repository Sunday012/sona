import { describe, expect, it } from 'vitest';
import { onboardingProgress } from './onboarding-navigation';

describe('patient onboarding progress', () => {
  it('fills one continuous track throughout the questionnaire', () => {
    expect(onboardingProgress(0, 15)).toBeCloseTo(6.67);
    expect(onboardingProgress(1, 15)).toBeCloseTo(13.33);
    expect(onboardingProgress(13, 15)).toBeCloseTo(93.33);
    expect(onboardingProgress(14, 15)).toBe(100);
  });

  it('never fills outside the progress track', () => {
    expect(onboardingProgress(-10, 15)).toBe(0);
    expect(onboardingProgress(30, 15)).toBe(100);
    expect(onboardingProgress(0, 0)).toBe(0);
  });
});
