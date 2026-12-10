/**
 * What the screens may show while a story's coloring pages are fetched.
 * Pages are tagged with the story they belong to, so switching books never shows
 * another book's pictures, or a placeholder before the real one arrives.
 */

/** Identifies a story's kept pages (optionally limited to `sceneIds`); '' when none to fetch. */
export function scenePagesKey(story, sceneIds = null) {
  const kept = story?.coloringPages ?? {};
  const entries = Array.isArray(sceneIds)
    ? sceneIds.filter(Boolean).map((id) => kept[id])
    : Object.values(kept);
  const ids = entries
    .map((p) => p?.generationId)
    .filter(Boolean)
    .sort();
  if (!ids.length) return '';
  const scope = Array.isArray(sceneIds) ? `:${sceneIds.filter(Boolean).sort().join(',')}` : '';
  return `${story.id}${scope}:${ids.join(',')}`;
}

/** state: { key, pages } of the last fetch -> { pages, isLoading } for `key`. */
export function scenePagesView(state, key) {
  if (!key) return { pages: {}, isLoading: false };
  if (state?.key !== key) return { pages: {}, isLoading: true };
  return { pages: state.pages, isLoading: false };
}
