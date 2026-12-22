/**
 * TODO convention for everything in /content
 *
 * - Missing value:   "birthYear": "TODO: जन्मवर्ष"
 *   Development shows [जन्मवर्ष]. Visitors see "माहिती लवकरच".
 * - Value to verify: add "reviewNote": "TODO: ..." next to it.
 *   The value itself is shown as normal.
 *
 * Both are plain strings, so a CMS text field can hold them.
 * Find them all: grep -rn "TODO:" content
 */
const TODO_PREFIX = "TODO:";

export function isTodo(value: string): boolean {
  return value.trimStart().startsWith(TODO_PREFIX);
}

export function todoLabel(value: string): string {
  return value.trimStart().slice(TODO_PREFIX.length).trim();
}

/**
 * Some placeholders, such as an event with no name or a player with no audio,
 * help editors but only confuse visitors. Those are drawn in development only.
 */
export const showPlaceholders = process.env.NODE_ENV === "development";
