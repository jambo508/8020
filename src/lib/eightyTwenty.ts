const TARGET_RATE = 0.8;

export function daysNeededFor8020(successDays: number, total: number): number {
  const needed = 4 * total - 5 * successDays; // derived from (S+n)/(T+n) >= 0.8
  return Math.max(0, Math.ceil(needed));
}

export function getEightyTwentyMessage(successDays: number, total: number): string {
  if (total === 0) {
    return 'Check in a few mornings to see your 80/20 trend here.';
  }

  const rate = successDays / total;
  const percent = Math.round(rate * 100);

  if (rate >= TARGET_RATE) {
    return `You're at ${percent}% — right on your 80/20. Keep stacking consistent days.`;
  }

  const daysNeeded = daysNeededFor8020(successDays, total);
  const dayWord = daysNeeded === 1 ? 'day' : 'days';
  return `You're at ${percent}% — hit ${daysNeeded} more consistent ${dayWord} in a row and you'll be on track for your 80/20.`;
}
