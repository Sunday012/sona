import type { PatientOnboardingInput } from '@sona/types';

export const topicRows = [
  ['Depression', 'Anxiety', 'Stress'],
  ['Academic pressure', 'Burnout'],
  ['Peer pressure', 'Addiction', 'Grief and loss'],
  ['Relationship difficulties', 'Family issues'],
  ['Loneliness', 'Low self-esteem'],
  ['Anger management', 'Emotional difficulties'],
  ['Career or life uncertainty'],
  ['Trauma and difficult experiences'],
  ['Sleep-related concerns'],
  ['Personal development'],
  ['Spiritual or faith-related struggles', 'Other'],
] as const;

export const under18 = 'Under 18';
export const ageGroups = [under18, '18–24', '25–34', '35–44', '45–54', '55 and above'] as const;
export const countries = [
  ['NG', 'Nigeria'],
  ['GH', 'Ghana'],
  ['KE', 'Kenya'],
  ['ZA', 'South Africa'],
  ['GB', 'United Kingdom'],
  ['US', 'United States'],
] as const;

export type Step = {
  id: string;
  title: string;
  description?: string;
  options?: readonly string[];
  multiple?: boolean;
};

export const steps: readonly Step[] = [
  { id: 'topics', title: 'What has brought you to Sona?' },
  {
    id: 'age',
    title: 'What is your age group?',
    description:
      'Tell us a bit about yourself, what you’re going through, and what you need in a professional.',
    options: ageGroups,
  },
  {
    id: 'gender',
    title: 'How do you identify?',
    description:
      'Sharing this information helps us understand you better and connect you with support that suits your needs.',
    options: ['Man', 'Woman', 'Non-binary', 'Prefer not to say'],
  },
  {
    id: 'relationship',
    title: 'What best describes your relationship status?',
    description:
      'Let us know your relationship status so we can better understand your circumstances and support needs.',
    options: ['Single', 'In a relationship', 'Married', 'Separated or divorced', 'Widowed'],
  },
  {
    id: 'religion',
    title: 'Which of these best describes your religious beliefs?',
    description:
      'Let us know your religious background so we can better understand your beliefs, values and personal support needs.',
    options: [
      'Christianity',
      'Islam',
      'Traditional or Indigenous beliefs',
      'Another religion',
      'Spiritual but not religious',
      'Not religious',
      'Prefer not to say',
    ],
  },
  {
    id: 'faith-match',
    title: 'How important is your religion to the professional?',
    description:
      'How important is it that your professional understands or shares your religious or spiritual beliefs?',
    options: [
      'Very important: I’d prefer someone who shares my beliefs',
      'Important: I’d like someone who respects and understands my beliefs',
      'Somewhat important: I’d appreciate cultural or religious awareness',
      'Not important: I’m comfortable speaking with anyone',
      'I’m not sure',
    ],
  },
  {
    id: 'location',
    title: 'Where are you currently located?',
    description:
      'This helps Sona identify professionals authorized and available to provide services in your location.',
  },
  {
    id: 'language',
    title: 'What language do you speak?',
    description: 'Which language would you feel most comfortable speaking?',
    options: ['English', 'Igbo', 'Yoruba', 'Hausa', 'Arabic', 'Another language'],
    multiple: true,
  },
  {
    id: 'professional',
    title: 'Do you have a preference for the professional you’d like to speak with?',
    options: ['Male', 'Female', 'No preference', 'Not sure yet'],
  },
  {
    id: 'mode',
    title: 'How do you prefer to receive support?',
    options: [
      'Text-based sessions',
      'Audio calls',
      'Video calls',
      'Face-to-face sessions, where available',
      'No preference',
    ],
  },
  {
    id: 'faith-sessions',
    title: 'How do you prefer your sessions?',
    description: 'Would you prefer faith-based or spiritual guidance where appropriate?',
    options: [
      'Yes, I’d appreciate that',
      'No, I’d prefer a professional approach without religious guidance',
      'It depends on the situation',
      'Not sure yet',
    ],
  },
  {
    id: 'availability',
    title: 'When will you generally be available for sessions?',
    description: 'Select all that apply.',
    options: ['Morning', 'Afternoon', 'Evening', 'Weekends', 'Flexible'],
    multiple: true,
  },
  {
    id: 'duration',
    title: 'How long have you been experiencing these concerns?',
    options: [
      'Recently',
      'A few weeks',
      'A few months',
      'Six months or longer',
      'It comes and goes',
      'I’m not sure',
    ],
  },
  {
    id: 'experience',
    title: 'Who have you spoken with?',
    description:
      'Have you ever spoken to a therapist, counsellor, or other mental-health professional before?',
    options: [
      'Yes, and it was helpful',
      'Yes, but it wasn’t a good experience',
      'Yes, but I didn’t continue',
      'No, this would be my first time',
      'Prefer not to say',
    ],
  },
  {
    id: 'story',
    title: 'Say it in your own words.',
    description: 'Optional. Write as much or as little as you like.',
  },
];

export type Answers = Record<string, string[]>;
const apiAge = {
  '18–24': '18–24',
  '25–34': '25–34',
  '35–44': '35–44',
  '45–54': '45–54',
  '55 and above': '55+',
} as const;

export function canComplete(age: string | undefined): age is keyof typeof apiAge {
  return age !== undefined && Object.hasOwn(apiAge, age);
}

export function onboardingPayload(answers: Answers, story?: string): PatientOnboardingInput {
  const age = answers.age?.[0];
  if (!canComplete(age)) throw new Error('Choose an eligible age group before continuing.');
  const selected = (key: string) => answers[key]?.[0];
  return {
    ageRange: apiAge[age],
    supportGoals: answers.topics ?? [],
    preferences: {
      gender: selected('gender'),
      relationship: selected('relationship'),
      religion: selected('religion'),
      faithMatch: selected('faith-match'),
      countryCode: selected('location'),
      languages: answers.language,
      professionalPreference: selected('professional'),
      sessionFormat: selected('mode'),
      faithSessions: selected('faith-sessions'),
      availability: answers.availability,
      concernDuration: selected('duration'),
      priorSupport: selected('experience'),
    },
    story: story?.trim() || undefined,
  };
}

export function toggleChoice(values: string[], value: string, multiple: boolean) {
  if (!multiple) return [value];
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}
