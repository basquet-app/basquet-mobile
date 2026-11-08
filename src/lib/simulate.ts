// Stands in for network latency until the real API exists.
export function simulateRequest(ms = 1200) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
