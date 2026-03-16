export function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

export function weightedRandom<T extends { weight: number }>(items: readonly T[]): T {
  const total = items.reduce((sum, i) => sum + i.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

export function dailyCycleFactor(date: Date): number {
  const hour = date.getHours();
  // Peak: 10am-2pm and 7pm-10pm, low: 2am-6am
  if (hour >= 2 && hour <= 6) return 0.3;
  if (hour >= 10 && hour <= 14) return 1.0;
  if (hour >= 19 && hour <= 22) return 0.9;
  if (hour >= 7 && hour <= 9) return 0.6;
  return 0.5;
}

export function generateTimeSeries(
  pointCount: number,
  baseValue: number,
  variance: number,
  startTime: Date
): { timestamp: string; value: number }[] {
  const intervalMs = (Date.now() - startTime.getTime()) / pointCount;
  return Array.from({ length: pointCount }, (_, i) => {
    const t = new Date(startTime.getTime() + i * intervalMs);
    const cycle = dailyCycleFactor(t);
    const noise = randomBetween(-variance, variance);
    return {
      timestamp: t.toISOString(),
      value: Math.max(0, baseValue * cycle + noise),
    };
  });
}

export function timeRangeToMs(range: string): number {
  const map: Record<string, number> = {
    '1h': 3600000,
    '6h': 21600000,
    '24h': 86400000,
    '7d': 604800000,
    '30d': 2592000000,
  };
  return map[range] ?? 86400000;
}

export function pointCountForRange(range: string): number {
  const map: Record<string, number> = {
    '1h': 60,
    '6h': 72,
    '24h': 96,
    '7d': 168,
    '30d': 180,
  };
  return map[range] ?? 96;
}
