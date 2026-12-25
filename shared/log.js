/**
 * Worker-side structured log. Tiny on purpose - one line JSON so `wrangler
 * tail` and Cloudflare dashboard logs stay greppable. Never log secrets or
 * full question banks.
 *
 * @param {string} event short snake_case name (e.g. `pack_load_fail`)
 * @param {Record<string, unknown>} [fields]
 */
export function log(event, fields = {}) {
  try {
    const line = JSON.stringify({
      t: Date.now(),
      event,
      ...fields,
    });
    console.log(line);
  } catch {
    /* logging must never throw */
  }
}

/**
 * Log and swallow a non-fatal failure (D1 down, asset miss, WS send).
 * @param {string} event
 * @param {unknown} err
 * @param {Record<string, unknown>} [fields]
 */
export function logCaught(event, err, fields = {}) {
  log(event, {
    ...fields,
    err: err instanceof Error ? err.message : String(err),
  });
}
