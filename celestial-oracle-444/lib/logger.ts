export function logInfo(event: string, meta?: Record<string, unknown>) {
  console.log(JSON.stringify({ level: "info", event, meta }));
}

export function logError(event: string, error: unknown, meta?: Record<string, unknown>) {
  console.error(JSON.stringify({ level: "error", event, error: String(error), meta }));
}
