export async function measureAsync<T>(action: () => Promise<T>): Promise<{ result: T; durationMs: number }> {
  const start = performance.now();
  const result = await action();
  return { result, durationMs: Math.round(performance.now() - start) };
}
