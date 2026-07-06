/**
 * Predefined cache time-to-live (TTL) presets, expressed in SECONDS.
 *
 * @remarks
 * - `SAFE` = 3600 (1 hour).
 * - `LOW_UPDATES` = 86400 (24 hours).
 * - `HIGH_UPDATES` = 900 (15 minutes).
 */
export const CACHE_EXPIRATION_TIME = {
	SAFE: 60 * 60,
	LOW_UPDATES: 60 * 60 * 24,
	HIGH_UPDATES: 60 * 15,
} as const;
