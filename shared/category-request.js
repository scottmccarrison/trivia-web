/**
 * Category request validation shared by the client and the worker so the
 * two sides never disagree about what is sendable.
 */

export const CATEGORY_REQUEST_MAX = 60;

/**
 * Normalize a category request into one clean line.
 * @param {unknown} raw
 * @returns {string} trimmed text (whitespace collapsed), capped at the max length
 */
export function cleanCategoryRequest(raw) {
  if (typeof raw !== 'string') return '';
  const line = raw.replace(/\s+/g, ' ').trim();
  // Slice by code point so an emoji is never cut in half.
  return Array.from(line).slice(0, CATEGORY_REQUEST_MAX).join('').trim();
}

/**
 * @param {unknown} raw
 * @returns {boolean} true when the cleaned text has something in it
 */
export function isValidCategoryRequest(raw) {
  return /[\p{L}\p{N}]/u.test(cleanCategoryRequest(raw));
}

/**
 * True when a requested category already exists in the catalog, by display
 * name or id, ignoring case and spacing. `catalog` is an array of
 * `{id, name}` entries (`/data/categories.json` or its fallback).
 * @param {string} request already-cleaned request text
 * @param {Array<{id?: string, name?: string, displayName?: string}>} catalog
 * @returns {string|null} the existing display name when it matches, else null
 */
export function findExistingCategory(request, catalog) {
  const key = String(request || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  if (!key || !Array.isArray(catalog)) return null;
  for (const c of catalog) {
    const name = String((c && (c.name || c.displayName)) || '');
    const id = String((c && c.id) || '');
    const nameKey = name.toLowerCase().replace(/[^a-z0-9]+/g, '');
    const idKey = id.toLowerCase().replace(/[^a-z0-9]+/g, '');
    if ((nameKey && nameKey === key) || (idKey && idKey === key)) {
      return name || id;
    }
  }
  return null;
}
