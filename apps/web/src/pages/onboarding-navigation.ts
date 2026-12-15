export function onboardingProgress(index: number, total: number) {
  if (total <= 0) return 0;
  const completed = Math.max(0, Math.min(index + 1, total));
  return (completed / total) * 100;
}
