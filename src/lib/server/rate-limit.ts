import "server-only";

export function createRateLimit(windowMs: number, maxRequests: number) {
  let timestamps: number[] = [];

  return () => {
    const now = Date.now();
    timestamps = timestamps.filter((timestamp) => now - timestamp < windowMs);
    if (timestamps.length >= maxRequests) return false;
    timestamps.push(now);
    return true;
  };
}
