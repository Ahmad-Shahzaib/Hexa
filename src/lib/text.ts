/**
 * Turns a CMS value into plain text. A translated field can arrive as a string or as an
 * { ar, en } object (when only one language is filled in); drawing an object as a React
 * child crashes the whole page, so everything shown as text goes through here.
 */
export function asText(value: unknown): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const o = value as Record<string, unknown>;
    for (const key of ['ar', 'en']) {
      const v = o[key];
      if (typeof v === 'string' && v.trim() !== '') return v;
    }
  }
  return '';
}
