const requestMap = new Map<string, { count: number; timestamp: number }>();

export function assertRateLimit(key: string, max = 20, windowMs = 60_000) {
  const now = Date.now();
  const existing = requestMap.get(key);

  if (!existing || now - existing.timestamp > windowMs) {
    requestMap.set(key, { count: 1, timestamp: now });
    return true;
  }

  if (existing.count >= max) {
    return false;
  }

  existing.count += 1;
  requestMap.set(key, existing);
  return true;
}
