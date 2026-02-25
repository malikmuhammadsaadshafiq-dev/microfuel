export function createErrorResponse(error: string, code: string): { error: string; code: string } {
  return { error, code };
}

export function validateEnv(key: string): string {
  const value = process.env[key];
  if (!value || value.trim().length === 0) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export function formatDate(d: Date): string {
  return d.toISOString();
}

export function generateId(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 11)}`;
}