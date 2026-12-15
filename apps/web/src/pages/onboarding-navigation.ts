export function onboardingProgress(index: number, total: number) {
  const current = Math.max(0, Math.min(index, total - 1));
  const last = current === total - 1;
  const questionCount = Math.max(1, total - 2);
  return [
    100,
    last ? 100 : Math.min(100, Math.round((current / questionCount) * 100)),
    last ? 100 : 0,
  ] as const;
}
