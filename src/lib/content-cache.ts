import { revalidateTag, unstable_cache } from "next/cache";

const TAG = "lessons";

/**
 * Lessons are the same for every learner and change only when the admin publishes,
 * so they are read from the database once. Never put a learner's own data here.
 */
export function cachedContent<Args extends unknown[], Result>(
  name: string,
  load: (...args: Args) => Promise<Result>,
) {
  // A new deployment may expect a new shape, so it starts with an empty cache.
  return unstable_cache(load, [name, process.env.VERCEL_GIT_COMMIT_SHA ?? "local"], {
    tags: [TAG],
    revalidate: 3600,
  });
}

/** Call after publishing. */
export function refreshContent() {
  revalidateTag(TAG, { expire: 0 });
}
