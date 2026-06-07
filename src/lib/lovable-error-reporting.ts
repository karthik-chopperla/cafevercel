// Error reporting stub — no external service dependency
export function reportError(error: unknown, _context: Record<string, unknown> = {}) {
  if (typeof window !== "undefined") {
    console.error(error);
  }
}
