/**
 * Aggregated counters returned by paginated count queries.
 */
export interface ICountItems {
	/** Total number of pages available. */
	totalPages: number;
	/** Total number of items counted. */
	count: number;
}
