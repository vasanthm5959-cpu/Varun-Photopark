/**
 * Helpers for `{{LIKE_THIS}}` placeholders. Every unknown business fact lives in
 * `src/content/site.ts` as a `{{TOKEN}}` string; these helpers let components
 * detect and highlight whatever hasn't been replaced yet.
 */
const TOKEN = /\{\{[^}]+\}\}/g;

export interface TextPart {
  text: string;
  placeholder: boolean;
}

/** True if the string still contains at least one `{{TOKEN}}`. */
export function hasPlaceholder(value: string): boolean {
  return /\{\{[^}]+\}\}/.test(value);
}

/** Splits a string into plain text and `{{TOKEN}}` parts, in order. */
export function splitPlaceholders(value: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of value.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: value.slice(last, index), placeholder: false });
    parts.push({ text: match[0], placeholder: true });
    last = index + match[0].length;
  }
  if (last < value.length) parts.push({ text: value.slice(last), placeholder: false });
  return parts;
}
