import { describe, expect, it } from 'vitest';
import { canComplete, onboardingPayload, steps, toggleChoice, topicRows, under18 } from './onboarding-steps';

describe('Sona patient onboarding', () => {
  it('opens with support topics and then age eligibility', () => {
    expect(steps.slice(0, 2).map(({ id }) => id)).toEqual(['topics', 'age']);
    expect(topicRows.flat()).toHaveLength(20);
    expect(steps.some(({ id }) => /identity|avatar|phone/.test(id))).toBe(false);
  });

  it('requires a valid adult age group before saving', () => {
    expect(canComplete(under18)).toBe(false);
    expect(canComplete(undefined)).toBe(false);
    expect(canComplete('any other string')).toBe(false);
    expect(() => onboardingPayload({ age: [under18] })).toThrow();
    expect(onboardingPayload({ age: ['55 and above'] }).ageRange).toBe('55+');
  });

  it('maps the supported questions and excludes unknown keys', () => {
    const payload = onboardingPayload(
      {
        age: ['18–24'],
        topics: ['Anxiety'],
        mode: ['Face-to-face sessions, where available'],
        religion: ['Prefer not to say'],
        language: ['English', 'Igbo'],
        availability: ['Evening'],
        location: ['NG'],
        unsupported: ['ignored'],
      },
      '  Synthetic note  ',
    );
    expect(JSON.parse(JSON.stringify(payload))).toEqual({
      ageRange: '18–24',
      supportGoals: ['Anxiety'],
      preferences: {
        sessionFormat: 'Face-to-face sessions, where available',
        religion: 'Prefer not to say',
        languages: ['English', 'Igbo'],
        availability: ['Evening'],
        countryCode: 'NG',
      },
      story: 'Synthetic note',
    });
    expect(onboardingPayload({ age: ['18–24'] }, '  ').story).toBeUndefined();
  });

  it('toggles multiple selections and replaces a single answer', () => {
    expect(toggleChoice(['Anxiety'], 'Stress', true)).toEqual(['Anxiety', 'Stress']);
    expect(toggleChoice(['Anxiety', 'Stress'], 'Stress', true)).toEqual(['Anxiety']);
    expect(toggleChoice(['Audio calls'], 'Video calls', false)).toEqual(['Video calls']);
  });
});
