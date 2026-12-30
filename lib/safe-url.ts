// Returns the input unchanged when it is an absolute http(s) URL, otherwise null.
// Used for links and images that come from external feeds and APIs.
export function safeHttpUrl(value: unknown): string | null {
  // The URL parser also accepts 'https:host', 'https:/x' and leading whitespace,
  // so the value must literally start with the scheme and '//'.
  if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return null;
  try {
    new URL(value);
    return value;
  } catch {
    return null;
  }
}
