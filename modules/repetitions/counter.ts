
export function increment(count: number): number {
  return count + 1;
}

export function decrement(count: number): number {
  return Math.max(0, count - 1);
}

export function reset(): number {
  return 0;
}
