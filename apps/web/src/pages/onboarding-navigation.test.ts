import { describe, expect, it } from 'vitest';
import { onboardingProgress } from './onboarding-navigation';

describe('patient onboarding progress', () => {
  it('starts with the first segment selected', () => {
    expect(onboardingProgress(0, 15)).toEqual([100, 0, 0]);
  });
  it('advances through the questions and reaches the last segment on the final page', () => {
    expect(onboardingProgress(1, 15)).toEqual([100, 8, 0]);
    expect(onboardingProgress(13, 15)).toEqual([100, 100, 0]);
    expect(onboardingProgress(14, 15)).toEqual([100, 100, 100]);
  });
});
