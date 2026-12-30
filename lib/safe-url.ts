// Returns the input unchanged when it is an absolute http(s) URL, otherwise null.
// Used for links and images that come from external feeds and APIs.
export function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:' ? value : null;
  } catch {
    return null;
  }
}
