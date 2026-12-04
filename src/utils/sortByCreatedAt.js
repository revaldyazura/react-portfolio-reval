/**
 * Convert a Firestore Timestamp, Date, number, or date string into epoch milliseconds.
 * Returns null when missing or invalid.
 */
export const toMillis = (value) => {
  if (value == null) return null;
  if (typeof value?.toMillis === "function") return value.toMillis();
  if (typeof value?.seconds === "number") {
    return value.seconds * 1000 + Math.floor((value.nanoseconds || 0) / 1e6);
  }
  if (value instanceof Date) {
    const ms = value.getTime();
    return Number.isNaN(ms) ? null : ms;
  }
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string") {
    const ms = Date.parse(value);
    return Number.isNaN(ms) ? null : ms;
  }
  return null;
};

/**
 * Extract creation timestamp in milliseconds from an item (supports createdAt or created_at).
 */
export const getCreatedAtMs = (item) =>
  toMillis(item?.createdAt ?? item?.created_at);

/**
 * Return a new array sorted by newest createdAt first.
 * Items missing createdAt are placed after timestamped items while preserving relative order.
 */
export const sortByCreatedAtDesc = (items = []) =>
  [...items].sort((a, b) => {
    const aMs = getCreatedAtMs(a);
    const bMs = getCreatedAtMs(b);
    if (aMs === null && bMs === null) return 0;
    if (aMs === null) return 1;
    if (bMs === null) return -1;
    return bMs - aMs;
  });

/**
 * Ensure every item in an experience array has a createdAt timestamp.
 * Missing items receive sequential timestamps older than existing ones while keeping their order.
 */
export const backfillExperienceCreatedAt = (items = []) => {
  let needsBackfill = false;
  const existingTimes = items
    .map((item) => getCreatedAtMs(item))
    .filter((ms) => ms !== null);

  const anchorMs = existingTimes.length > 0
    ? Math.min(...existingTimes) - 1000
    : Date.now() - 1000;

  let missingOffset = 0;
  const normalized = items.map((item) => {
    if (getCreatedAtMs(item) !== null) return item;
    needsBackfill = true;
    const createdAt = new Date(anchorMs - missingOffset * 1000);
    missingOffset += 1;
    return { ...item, createdAt };
  });

  return { normalized, needsBackfill };
};
