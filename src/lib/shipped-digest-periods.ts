// UTC calendar boundaries identify a period irrespective of source or time of day.
export function digestPeriodKey(start: Date, end: Date): string | null {
  if (!(start instanceof Date) || !(end instanceof Date) ||
      !Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) return null;
  const from = start.toISOString().slice(0, 10);
  const to = end.toISOString().slice(0, 10);
  return from <= to ? `${from}/${to}` : null;
}

export function isAnnualDigest(start: Date, end: Date): boolean {
  const key = digestPeriodKey(start, end);
  return !!key && /^([0-9]{4})-01-01\/\1-12-31$/.test(key);
}

// Copies of the existing June and July 2026 PDS digests for offline builds.
// They are intentionally outside the sync source collection.
export const archivedDigestFallbacks = [
  {
    "label": "June 2026",
    "start": "2026-06-01",
    "end": "2026-06-30",
    "markdown": "June was about making Jazz safer at the boundaries: the places where data arrives from elsewhere, where multiple runtimes meet, and where a bad assumption can turn into a crash or data loss. I fixed deep-history forwarding so hundreds of ancestors no longer overflow the call stack, stopped a permissions race from denying legitimate local writes, and prevented rejected owner updates from hard-deleting rows created by the backend.\n\nI also made multiple Jazz clients share one WASM runtime and bundled the SharedWorker into a self-contained file, fixing production crashes in Svelte, Vue, Webpack, Turbopack, and Vite.\n\nDeveloper experience got a similar upgrade. Starter projects now build and pass browser tests before release, documentation examples are type-checked, and a new public shared entry point makes it possible to build bindings for other frameworks. Session state now stays reactive in Svelte and Vue, and query and subscription hooks behave consistently across React, Svelte and Vue. The new grow-only set merge strategy lets concurrent list updates converge without one device wiping out another.\n\nFinally, I removed admin secrets from startup logs, added a warning for missing production authentication, and fixed Svelte Language Tools declaration files being written outside their intended output directory. Thirteen distinct contributions landed in June."
  },
  {
    "label": "July 2026",
    "start": "2026-07-01",
    "end": "2026-07-31",
    "markdown": "July was a month of making writes and recovery fail safely. I made rejected writes terminal during replay, saved direct-batch recovery before exposing rows, restored migrated row history when deletes were replayed, and stopped live browser sessions being reclaimed while they were still saving. These changes reduce the chance that reconnects, retries or concurrent tests turn partial state into lost data.\n\nAt the type and platform edges, I updated Jazz and Classic Jazz to patched Next.js releases, fixed Better Auth 1.6 client-type compatibility, made integer validation explicit before native writes, and preserved TypeScript types through column modifiers. These are small-looking changes with wide impact: fewer security surprises, clearer errors, and less type information lost as APIs are composed.\n\nDocs and release hygiene rounded it out. I refreshed guides and examples to match current behaviour, including the packaged MCP docs, and removed stale permission examples. Eleven distinct contributions landed across Jazz and Classic Jazz."
  }
].map((digest) => ({
  ...digest,
  start: new Date(digest.start),
  end: new Date(digest.end),
}));
